import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-foreground text-background">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero_home_01.jpg"
          alt="Studio Cardiologico"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            Studio Cardiologico Demola
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
            Prenditi cura del tuo cuore
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Professionalita, esperienza e tecnologie avanzate per la diagnosi e la
            prevenzione delle patologie cardiovascolari. Il tuo benessere e la
            nostra priorita.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="tel:+393208331223"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Phone className="h-4 w-4" />
              Prenota una Visita
            </a>
            <Link
              href="/servizi"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-background/20 bg-background/10 px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-background/20"
            >
              I Nostri Servizi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
