import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm } from "@/components/property/inquiry-form";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/contacto")({ component: ContactPage });

function ContactPage() {
  const { tx } = useLanguage();
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <p className="text-xs tracking-brand uppercase text-gold">{tx("Estudio", "Studio")}</p>
        <h1 className="mt-3 font-display text-title">{tx("Hablemos con calma", "Let's talk")}</h1>
        <p className="mt-4 max-w-prose text-sm text-muted sm:text-base">
          {tx(
            "UpBrick trabaja con cita. Si busca una residencia de la colección —o algo que aún no está en ella— deje un mensaje. Respondemos en horario de estudio, de lunes a viernes.",
            "UpBrick works by appointment. If you are looking for a residence in the collection—or something not listed yet—leave us a message. We reply during studio hours, Monday to Friday.",
          )}
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <Office
            city="Madrid"
            line="Calle de Serrano, 44"
            detail="Salamanca"
            hours={tx("L–V · 10:00–19:00", "Mon–Fri · 10:00–19:00")}
          />
          <Office
            city="Barcelona"
            line="Provença, 286"
            detail="Eixample"
            hours={tx("L–V · 10:00–19:00", "Mon–Fri · 10:00–19:00")}
          />
          <Office
            city="Santiago"
            line="Alonso de Córdova, 5320"
            detail="Vitacura"
            hours={tx("L–V · 09:00–18:00", "Mon–Fri · 09:00–18:00")}
          />
        </div>

        <dl className="mt-12 grid gap-4 text-sm">
          <div>
            <dt className="text-xs tracking-brand uppercase text-muted">Email</dt>
            <dd className="mt-1">
              <a className="text-gold hover:text-paper" href="mailto:hola@upbrick.es">
                hola@upbrick.es
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-brand uppercase text-muted">WhatsApp</dt>
            <dd className="mt-1">
              <a
                className="text-gold hover:text-paper"
                href="https://wa.me/56987654321"
                target="_blank"
                rel="noreferrer"
              >
                +56 9 8765 4321
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-brand uppercase text-muted">
              {tx("Teléfono España", "Spain phone")}
            </dt>
            <dd className="mt-1">
              <a className="text-paper hover:text-gold" href="tel:+34910000444">
                +34 910 000 444
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <div className="lg:col-span-6">
        <InquiryForm />
      </div>
    </section>
  );
}

function Office({
  city,
  line,
  detail,
  hours,
}: {
  city: string;
  line: string;
  detail: string;
  hours: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <p className="text-xs tracking-brand uppercase text-gold">{city}</p>
      <p className="mt-3 font-display text-section">{line}</p>
      <p className="mt-1 text-sm text-muted">{detail}</p>
      <p className="mt-4 text-xs tracking-brand uppercase text-muted">{hours}</p>
    </div>
  );
}
