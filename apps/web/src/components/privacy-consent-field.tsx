interface PrivacyConsentFieldProps {
  id: string;
  name: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export default function PrivacyConsentField({
  id,
  name,
  checked,
  onChange,
}: PrivacyConsentFieldProps) {
  return (
    <div className="rounded-lg bg-gray-50 p-4">
      <p className="text-gray-700 text-sm">
        Responsable: Juan Pedro Toledano Bermejo. Finalidad: atender y responder
        tu solicitud. Consulta la información completa y tus derechos en la{" "}
        <a className="text-blue-800 underline" href="/privacidad">
          política de privacidad
        </a>
        .
      </p>
      <label
        className="mt-3 flex items-start gap-3 text-gray-800 text-sm"
        htmlFor={id}
      >
        <input
          {...(checked === undefined ? {} : { checked })}
          className="mt-1 h-4 w-4 shrink-0"
          id={id}
          name={name}
          onChange={(event) => onChange?.(event.target.checked)}
          required
          type="checkbox"
          value="yes"
        />
        <span>
          He leído la información y consiento el tratamiento de mis datos para
          gestionar esta solicitud. Si incluyo datos de salud, consiento
          expresamente su tratamiento para esta finalidad.
        </span>
      </label>
    </div>
  );
}
