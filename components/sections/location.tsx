import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Location() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Dove Siamo
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Vieni a trovarci
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Lo studio si trova a Fasano, facilmente raggiungibile e con ampio
            parcheggio disponibile.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Map */}
          <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] rounded-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.8!2d17.3571!3d40.8298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sVia%20Artigianato%2C%2019%2C%20Fasano%20BR!5e0!3m2!1sit!2sit!4v1699999999999!5m2!1sit!2sit"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Posizione Studio Cardiologico Demola"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-semibold text-card-foreground">
                Informazioni di Contatto
              </h3>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Indirizzo</p>
                    <p className="mt-1 text-muted-foreground">
                      Via Artigianato, 19
                      <br />
                      72015 Fasano (BR)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Telefono</p>
                    <a
                      href="tel:+393208331223"
                      className="mt-1 block text-muted-foreground hover:text-primary transition-colors"
                    >
                      320 833 1223
                    </a>
                    <a
                      href="tel:+393349aboriti"
                      className="mt-1 block text-muted-foreground hover:text-primary transition-colors"
                    >
                      334 9451497
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Email</p>
                    <a
                      href="mailto:studiocardiologicodemola@gmail.com"
                      className="mt-1 block text-muted-foreground hover:text-primary transition-colors break-all"
                    >
                      studiocardiologicodemola@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-primary/10 p-3">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Orari</p>
                    <div className="mt-1 text-muted-foreground">
                      <p>Lunedi - Venerdi</p>
                      <p>09:00 - 13:00 / 15:30 - 19:30</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="tel:+393208331223"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Phone className="h-4 w-4" />
                  Prenota Appuntamento
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
