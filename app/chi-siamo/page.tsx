import type { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Heart, Clock } from "lucide-react";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Chi Siamo | Studio Cardiologico Demola",
  description:
    "Scopri il team di cardiologi dello Studio Cardiologico Demola a Fasano. Professionalita, esperienza e dedizione per la salute del tuo cuore.",
};

const team = [
  {
    name: "Dr. Pierluigi Demola",
    role: "Cardiologo",
    image: "/images/ff8d8bc18ea3d33187ee1aa300a5f9f7.jpeg",
    bio: "Il Dr. Pierluigi Demola e un cardiologo con una consolidata esperienza nel campo della diagnostica e prevenzione cardiovascolare. Laureato in Medicina e Chirurgia e specializzato in Cardiologia, ha maturato la sua esperienza presso importanti strutture ospedaliere. Si dedica con passione alla cura dei pazienti, combinando competenze tecniche avanzate con un approccio empatico e personalizzato.",
  },
  {
    name: "Dr.ssa Maria Antonietta Demola",
    role: "Cardiologa",
    image: "/images/c711b9a56700bd1c8b0294e95256ec28.jpeg",
    bio: "La Dr.ssa Maria Antonietta Demola e una specialista in Cardiologia con particolare interesse per la prevenzione cardiovascolare e l'imaging cardiaco. La sua formazione include esperienze presso centri di eccellenza nel campo della cardiologia. Si distingue per la sua attenzione al paziente e la capacita di comunicare in modo chiaro e rassicurante.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Passione",
    description:
      "Amiamo il nostro lavoro e ci dedichiamo con passione alla salute dei nostri pazienti.",
  },
  {
    icon: Award,
    title: "Eccellenza",
    description:
      "Utilizziamo tecnologie all'avanguardia e ci aggiorniamo costantemente.",
  },
  {
    icon: Users,
    title: "Empatia",
    description:
      "Ascoltiamo i nostri pazienti e li accompagniamo in un percorso di cura personalizzato.",
  },
  {
    icon: Clock,
    title: "Puntualita",
    description:
      "Rispettiamo il tempo dei nostri pazienti con appuntamenti puntuali.",
  },
];

export default function ChiSiamoPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-foreground py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">
              Chi Siamo
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-background sm:text-5xl text-balance">
              Il Nostro Team
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              Un team di cardiologi esperti e qualificati, uniti dalla passione
              per la medicina cardiovascolare e dalla dedizione ai pazienti.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {team.map((member, index) => (
              <div
                key={member.name}
                className={`flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className="flex-1">
                  <div className="aspect-[4/5] relative overflow-hidden rounded-2xl">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <p className="text-sm font-medium uppercase tracking-wider text-primary">
                    {member.role}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                    {member.name}
                  </h2>
                  <p className="mt-6 text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              I Nostri Valori
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Cosa ci guida ogni giorno
            </h2>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-card p-8 text-center"
              >
                <div className="mx-auto inline-flex rounded-xl bg-primary/10 p-3">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-card-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Gallery */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Il Nostro Studio
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Un ambiente accogliente
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              Il nostro studio e stato progettato per garantire il massimo
              comfort ai pazienti, con ambienti moderni e attrezzature
              all&apos;avanguardia.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="aspect-[4/3] relative overflow-hidden rounded-2xl">
              <Image
                src="/images/photo_2023-09-16_11-41-30.jpg"
                alt="Sala d'attesa"
                fill
                className="object-cover"
              />
            </div>
            <div className="aspect-[4/3] relative overflow-hidden rounded-2xl">
              <Image
                src="/images/photo_2023-09-16_11-41-32.jpg"
                alt="Studio medico"
                fill
                className="object-cover"
              />
            </div>
            <div className="aspect-[4/3] relative overflow-hidden rounded-2xl sm:col-span-2 lg:col-span-1">
              <Image
                src="/images/photo_2023-09-16_11-41-35.jpg"
                alt="Attrezzature"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
