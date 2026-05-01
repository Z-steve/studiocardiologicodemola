import Link from "next/link";
import {
  Heart,
  Activity,
  Stethoscope,
  Clock,
  ArrowRight,
  Waves,
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Visita Cardiologica",
    description:
      "Valutazione completa dello stato di salute cardiovascolare con anamnesi e esame obiettivo.",
  },
  {
    icon: Activity,
    title: "Elettrocardiogramma",
    description:
      "ECG a riposo per la registrazione dell'attivita elettrica del cuore.",
  },
  {
    icon: Heart,
    title: "Ecocardiogramma",
    description:
      "Ecografia cardiaca per visualizzare la struttura e la funzione del cuore.",
  },
  {
    icon: Clock,
    title: "Holter ECG",
    description:
      "Monitoraggio continuo dell'attivita cardiaca per 24-48 ore.",
  },
  {
    icon: Waves,
    title: "Holter Pressorio",
    description:
      "Monitoraggio della pressione arteriosa nelle 24 ore per una diagnosi accurata.",
  },
  {
    icon: Activity,
    title: "ECG da Sforzo",
    description:
      "Test sotto sforzo per valutare la risposta cardiovascolare all'esercizio.",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            I Nostri Servizi
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Diagnosi e prevenzione cardiovascolare
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Offriamo una gamma completa di servizi diagnostici per la salute del
            tuo cuore, utilizzando attrezzature di ultima generazione.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="inline-flex rounded-xl bg-primary/10 p-3">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/servizi"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Scopri tutti i servizi
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
