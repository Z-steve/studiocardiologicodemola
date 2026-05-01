import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const team = [
  {
    name: "Dr. Pierluigi Demola",
    role: "Cardiologo",
    image: "/images/ff8d8bc18ea3d33187ee1aa300a5f9f7.jpeg",
    description:
      "Specialista in Cardiologia con anni di esperienza nella diagnosi e trattamento delle patologie cardiovascolari.",
  },
  {
    name: "Dr.ssa Maria Antonietta Demola",
    role: "Cardiologa",
    image: "/images/c711b9a56700bd1c8b0294e95256ec28.jpeg",
    description:
      "Specialista in Cardiologia, dedicata alla prevenzione e cura delle malattie del cuore.",
  },
];

export function TeamPreview() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Il Nostro Team
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Professionisti al tuo servizio
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Un team di cardiologi esperti e qualificati, pronti ad accoglierti con
            professionalita e attenzione.
          </p>
        </div>

        {/* Team Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {team.map((member) => (
            <div
              key={member.name}
              className="group overflow-hidden rounded-2xl bg-card"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-sm font-medium text-primary">{member.role}</p>
                <h3 className="mt-1 text-xl font-semibold text-card-foreground">
                  {member.name}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/chi-siamo"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Scopri di piu su di noi
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
