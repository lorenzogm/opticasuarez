import { Link } from "@tanstack/react-router";
import * as React from "react";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";

interface HeroCarouselProps {
  images: {
    src: string;
    alt: string;
    title: string;
    subtitle: string;
    description: string;
  }[];
  cta?: string;
  ctaHref?: string;
  autoSlide?: boolean;
  slideInterval?: number;
}

export default function HeroCarousel({
  images,
  cta,
  ctaHref,
  autoSlide = true,
  slideInterval = 5000,
}: HeroCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  // Auto-slide functionality
  React.useEffect(() => {
    if (!(api && autoSlide)) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, slideInterval);

    return () => clearInterval(interval);
  }, [api, autoSlide, slideInterval]);

  if (!images || images.length === 0) {
    return null;
  }

  const currentImage = images[current - 1] || images[0];

  return (
    <section className="relative mt-16 w-full overflow-hidden bg-gray-900 sm:aspect-video">
      <div className="absolute inset-0">
        <Carousel
          className="h-full w-full [&>div]:h-full"
          opts={{
            align: "start",
            loop: true,
          }}
          setApi={setApi}
        >
          <CarouselContent className="-ml-0 h-full">
            {images.map((image, index) => (
              <CarouselItem className="h-full pl-0" key={index}>
                <div className="relative h-full w-full">
                  <img
                    alt={image.alt}
                    className="h-full w-full object-cover object-center"
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : undefined}
                    loading={index === 0 ? "eager" : "lazy"}
                    src={image.src}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation Arrows - Custom styled */}
          {images.length > 1 && (
            <>
              <CarouselPrevious className="sm:-translate-y-1/2 absolute top-auto bottom-4 left-4 z-30 h-12 w-12 translate-y-0 border-white/30 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 hover:text-white sm:top-1/2 sm:bottom-auto" />
              <CarouselNext className="sm:-translate-y-1/2 absolute top-auto right-4 bottom-4 z-30 h-12 w-12 translate-y-0 border-white/30 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 hover:text-white sm:top-1/2 sm:bottom-auto" />
            </>
          )}
        </Carousel>
      </div>

      {/* Content Overlay */}
      <div className="pointer-events-none relative z-20 flex items-center justify-center bg-black/40 py-8 pb-24 sm:absolute sm:inset-0 sm:h-full sm:py-0">
        <div className="container pointer-events-auto mx-auto max-w-6xl px-4 text-center text-white sm:px-20">
          <div className="animate-fade-in-up">
            <h1 className="mb-2 font-bold text-2xl uppercase tracking-wide drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl">
              {currentImage.title}
            </h1>
            <p className="mb-3 font-semibold text-blue-300 text-lg uppercase tracking-wide drop-shadow-lg sm:text-2xl md:text-3xl lg:text-4xl">
              {currentImage.subtitle}
            </p>
            <p className="mb-4 font-medium text-sm uppercase tracking-wide drop-shadow-lg sm:text-lg md:text-xl lg:text-2xl">
              {currentImage.description}
            </p>
            {cta && ctaHref && (
              <Link
                className="inline-block transform rounded-lg bg-blue-600 px-4 py-2 font-semibold text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-blue-700 hover:shadow-xl sm:px-6 sm:py-3 sm:text-base md:px-8 md:text-lg"
                to={ctaHref}
              >
                {cta}
              </Link>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
              <a
                className="flex min-h-11 items-center rounded-lg bg-white px-3 py-2 font-semibold text-blue-900 text-sm"
                href="tel:+34953093062"
              >
                Llamar Bulevar: 953-093-062
              </a>
              <a
                className="flex min-h-11 items-center rounded-lg bg-white px-3 py-2 font-semibold text-blue-900 text-sm"
                href="tel:+34953223180"
              >
                Llamar Centro: 953-223-180
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      {images.length > 1 && (
        <div className="-translate-x-1/2 absolute bottom-4 left-1/2 z-30 flex">
          {images.map((_, index) => (
            <button
              aria-label={`Go to slide ${index + 1}`}
              className="flex h-12 w-12 items-center justify-center"
              key={index}
              onClick={() => api?.scrollTo(index)}
            >
              <span
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  index === current - 1 ? "bg-white" : "bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>
      )}

      {/* Simple CSS animation instead of complex animations */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `,
        }}
      />
    </section>
  );
}
