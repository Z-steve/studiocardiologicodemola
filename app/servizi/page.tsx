import type { Metadata } from "next";
import {
  Heart,
  Activity,
  Stethoscope,
  Clock,
  Waves,
  HeartPulse,
  Phone,
} from "lucide-react";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Servizi | Studio Cardiologico Demola",
  description:
    "Scopri i nostri servizi di cardiologia: visite cardiologiche, ECG, ecocardiogramma, Holter, monitoraggio pressione e molto altro.",
};

const services = [
  {
    icon: Stethoscope,
    title: "Visita Cardiologica",
    description:
      "La visita cardiologica e il primo passo per valutare lo stato di salute del sistema cardiovascolare. Include anamnesi completa, misurazione della pressione arteriosa, auscultazione cardiaca e valutazione dei fattori di rischio.",
    features: [
      "Anamnesi dettagliata",
      "Esame obiettivo completo",
      "Valutazione fattori di rischio",
      "Piano terapeutico personalizzato",
    ],
  },
  {
    icon: Activity,
    title: "Elettrocardiogramma (ECG)",
    description:
      "L'elettrocardiogramma a riposo e un esame non invasivo che registra l'attivita elettrica del cuore. Permette di identificare aritmie, ischemie e altre anomalie cardiache.",
    features: [
      "Esame rapido e indolore",
      "Risultati immediati",
      "Identificazione aritmie",
      "Valutazione ritmo cardiaco",
    ],
  },
  {
    icon: Heart,
    title: "Ecocardiogramma",
    description:
      "L'ecocardiogramma color-Doppler e un esame ecografico che permette di visualizzare la struttura del cuore, valutare la funzione contrattile e studiare il flusso sanguigno nelle cavita cardiache.",
    features: [
      "Visualizzazione struttura cardiaca",
      "Valutazione funzione ventricolare",
      "Studio valvole cardiache",
      "Misurazione flussi sanguigni",
    ],
  },
  {
    icon: Clock,
    title: "Holter ECG 24-48h",
    description:
      "Il monitoraggio Holter e un esame che registra continuamente l'attivita elettrica del cuore per 24-48 ore, permettendo di identificare aritmie intermittenti non rilevabili con un ECG standard.",
    features: [
      "Monitoraggio continuo 24-48h",
      "Rilevamento aritmie intermittenti",
      "Correlazione sintomi-ritmo",
      "Dispositivo portatile comodo",
    ],
  },
  {
    icon: Waves,
    title: "Holter Pressorio (ABPM)",
    description:
      "Il monitoraggio ambulatoriale della pressione arteriosa misura la pressione durante le normali attivita quotidiane e il sonno, fornendo un profilo pressorio completo delle 24 ore.",
    features: [
      "Misurazione automatica 24h",
      "Profilo pressorio notturno",
      "Diagnosi ipertensione mascherata",
      "Valutazione efficacia terapia",
    ],
  },
  {
    icon: HeartPulse,
    title: "ECG da Sforzo",
    description:
      "Il test da sforzo valuta la risposta cardiovascolare all'esercizio fisico, utile per diagnosticare cardiopatia ischemica e valutare la capacita funzionale.",
    features: [
      "Valutazione sotto sforzo",
      "Diagnosi cardiopatia ischemica",
      "Capacita funzionale",
      "Monitoraggio continuo",
    ],
  },
];

export default function ServiziPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-foreground py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">
              I Nostri Servizi
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-background sm:text-5xl text-balance">
              Diagnostica Cardiovascolare
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              Offriamo una gamma completa di esami diagnostici per la
              prevenzione e il monitoraggio delle patologie cardiovascolari.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Icon Card */}
                <div className="flex-1">
                  <div className="rounded-2xl border border-border bg-card p-8 lg:p-12">
                    <div className="inline-flex rounded-xl bg-primary/10 p-4">
                      <service.icon className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="mt-6 font-serif text-2xl font-bold text-card-foreground sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="flex-1">
                  <h3 className="text-sm font-medium uppercase tracking-wider text-primary">
                    Caratteristiche
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span className="text-card-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <a
                      href="tel:+393208331223"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      <Phone className="h-4 w-4" />
                      Prenota questo esame
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
