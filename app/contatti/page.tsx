import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Instagram, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Contatti | Studio Cardiologico Demola",
  description:
    "Contatta lo Studio Cardiologico Demola a Fasano. Prenota la tua visita cardiologica chiamando il 320 833 1223.",
};

export default function ContattiPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-foreground py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-accent">
              Contatti
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-background sm:text-5xl text-balance">
              Prenota la tua visita
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              Siamo a tua disposizione per rispondere alle tue domande e
              prenotare un appuntamento.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                Informazioni di Contatto
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Puoi contattarci telefonicamente o tramite email. Lo studio si
                trova a Fasano, in Via Artigianato 19, facilmente raggiungibile
                con ampio parcheggio disponibile.
              </p>

              <div className="mt-10 space-y-8">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Indirizzo</p>
                    <p className="mt-1 text-muted-foreground">
                      Via Artigianato, 19
                      <br />
                      72015 Fasano (BR)
                    </p>
                    <a
                      href="https://maps.google.com/?q=Via+Artigianato+19+Fasano+BR"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
                    >
                      Apri in Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Telefono</p>
                    <a
                      href="tel:+393208331223"
                      className="mt-1 block text-muted-foreground hover:text-primary transition-colors"
                    >
                      320 833 1223 (Dr. Pierluigi Demola)
                    </a>
                    <a
                      href="tel:+393349451497"
                      className="mt-1 block text-muted-foreground hover:text-primary transition-colors"
                    >
                      334 945 1497 (Dr.ssa Maria A. Demola)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <a
                      href="mailto:studiocardiologicodemola@gmail.com"
                      className="mt-1 block text-muted-foreground hover:text-primary transition-colors"
                    >
                      studiocardiologicodemola@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Orari di Apertura</p>
                    <div className="mt-1 text-muted-foreground">
                      <div className="flex justify-between gap-8">
                        <span>Lunedi - Venerdi</span>
                        <span>09:00 - 13:00</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span></span>
                        <span>15:30 - 19:30</span>
                      </div>
                      <div className="flex justify-between gap-8 mt-2">
                        <span>Sabato - Domenica</span>
                        <span className="text-muted-foreground/60">Chiuso</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <Instagram className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Social</p>
                    <a
                      href="https://www.instagram.com/studiocardiologicodemola/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                    >
                      @studiocardiologicodemola
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* MioDottore Link */}
              <div className="mt-10 rounded-2xl border border-border bg-card p-6">
                <p className="font-semibold text-card-foreground">
                  Prenota Online
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Puoi prenotare comodamente online tramite MioDottore.it
                </p>
                <a
                  href="https://www.miodottore.it/pierluigi-demola/cardiologo/fasano"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Prenota su MioDottore
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Map */}
            <div>
              <div className="aspect-square lg:aspect-auto lg:h-full min-h-[500px] rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.8!2d17.3571!3d40.8298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sVia%20Artigianato%2C%2019%2C%20Fasano%20BR!5e0!3m2!1sit!2sit!4v1699999999999!5m2!1sit!2sit"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Posizione Studio Cardiologico Demola"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl text-balance">
              Hai bisogno di una visita?
            </h2>
            <p className="mt-4 max-w-xl text-primary-foreground/80 leading-relaxed">
              Chiamaci subito per prenotare un appuntamento. Siamo a tua
              disposizione dal lunedi al venerdi.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+393208331223"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-8 py-4 text-lg font-medium text-foreground transition-colors hover:bg-background/90"
              >
                <Phone className="h-5 w-5" />
                320 833 1223
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
