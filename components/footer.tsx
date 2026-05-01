import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/imagecardiology.png"
                alt="Studio Cardiologico Demola"
                width={48}
                height={48}
                className="h-12 w-12 brightness-0 invert"
              />
              <div>
                <p className="font-serif text-lg font-semibold">
                  Studio Cardiologico
                </p>
                <p className="text-sm text-muted">Demola</p>
              </div>
            </Link>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              Professionalita e competenza al servizio della salute del tuo cuore.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Navigazione
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/" className="text-sm text-muted hover:text-background transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/servizi" className="text-sm text-muted hover:text-background transition-colors">
                  Servizi
                </Link>
              </li>
              <li>
                <Link href="/chi-siamo" className="text-sm text-muted hover:text-background transition-colors">
                  Chi Siamo
                </Link>
              </li>
              <li>
                <Link href="/contatti" className="text-sm text-muted hover:text-background transition-colors">
                  Contatti
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Contatti
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-muted">
                  Via Artigianato, 19<br />
                  72015 Fasano (BR)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a href="tel:+393208331223" className="text-sm text-muted hover:text-background transition-colors">
                  320 833 1223
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <a href="mailto:studiocardiologicodemola@gmail.com" className="text-sm text-muted hover:text-background transition-colors">
                  studiocardiologicodemola@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Orari
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div className="text-sm text-muted">
                  <p>Lunedi - Venerdi</p>
                  <p>09:00 - 13:00</p>
                  <p>15:30 - 19:30</p>
                </div>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a
                href="https://www.instagram.com/studiocardiologicodemola/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-background/10 p-2.5 text-muted hover:bg-background/20 hover:text-background transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8">
          <p className="text-center text-sm text-muted">
            &copy; {new Date().getFullYear()} Studio Cardiologico Demola. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
