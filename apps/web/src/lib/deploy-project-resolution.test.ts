import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const workflowPath = ".github/workflows/deploy.yml";
const root = existsSync(workflowPath) ? process.cwd() : resolve("../..");
const workflow = readFileSync(join(root, workflowPath), "utf8");
const resolutionStep = workflow
  .split("      - name: Resolve Vercel project ID\n")[1]
  .split("      - name: Setup pnpm\n")[0]
  .replace(/^ {8}run: \|\n/m, "")
  .replace(/^ {10}/gm, "");

function resolveProject(
  target: string,
  response: string,
  terraformProject = ""
) {
  const directory = mkdtempSync(join(tmpdir(), "deploy-project-"));
  const envFile = join(directory, "github-env");
  try {
    const result = spawnSync(
      "bash",
      [
        "-eo",
        "pipefail",
        "-c",
        `curl() {
          [[ "$*" == *"/v4/aliases/opticasuarezjaen.es?teamId=team_test"* ]] || return 1
          [[ "$MOCK_RESPONSE" != "__ERROR__" ]] || return 22
          printf '%s' "$MOCK_RESPONSE"
        }
        ${resolutionStep}`,
      ],
      {
        encoding: "utf8",
        env: {
          ...process.env,
          GITHUB_ENV: envFile,
          MOCK_RESPONSE: response,
          PREVIEW_VERCEL_PROJECT_ID: "prj_preview",
          VERCEL_ORG_ID: "team_test",
          VERCEL_PROJECT_ID: terraformProject,
          VERCEL_TARGET: target,
          VERCEL_TOKEN: "test",
        },
      }
    );
    return {
      status: result.status,
      output: result.stdout + result.stderr,
      environment: existsSync(envFile) ? readFileSync(envFile, "utf8") : "",
    };
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

describe("Vercel project resolution", () => {
  it("uses the project assigned to the production domain", () => {
    expect(
      resolveProject("production", '{"projectId":"prj_live"}')
    ).toMatchObject({
      status: 0,
      environment: "VERCEL_PROJECT_ID=prj_live\n",
    });
  });

  it("keeps preview deployments on the configured preview project", () => {
    expect(resolveProject("preview", "")).toMatchObject({
      status: 0,
      environment: "VERCEL_PROJECT_ID=prj_preview\n",
    });
  });

  it("fails closed when the domain has no project", () => {
    expect(resolveProject("production", '{"projectId":null}').status).not.toBe(
      0
    );
  });

  it("fails closed when the domain lookup fails", () => {
    expect(resolveProject("production", "__ERROR__").status).not.toBe(0);
  });

  it("accepts a matching Terraform project", () => {
    expect(
      resolveProject("production", '{"projectId":"prj_live"}', "prj_live")
    ).toMatchObject({
      status: 0,
      environment: "VERCEL_PROJECT_ID=prj_live\n",
    });
  });

  it("rejects a Terraform project that differs from the production domain", () => {
    expect(
      resolveProject("production", '{"projectId":"prj_live"}', "prj_other")
        .status
    ).not.toBe(0);
  });
});
