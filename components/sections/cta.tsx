import { Phone, Calendar } from "lucide-react";

export function CTA() {
  return (
    <section className="bg-primary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl text-balance">
            Prenota la tua visita
          </h2>
          <p className="mt-4 max-w-xl text-primary-foreground/80 leading-relaxed">
            Non aspettare, la salute del tuo cuore e importante. Contattaci oggi
            stesso per prenotare un appuntamento.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="tel:+393208331223"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background/90"
            >
              <Phone className="h-4 w-4" />
              320 833 1223
            </a>
            <a
              href="https://www.miodottore.it/pierluigi-demola/cardiologo/fasano"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/20"
            >
              <Calendar className="h-4 w-4" />
              Prenota Online
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
