import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";
import { Art, At, Line, Section, Tag } from "./kit";
import { Stage } from "./stage";

type Field = "name" | "email" | "subject" | "message";
const LABELS: Record<Field, string> = { name: "Nome", email: "E-mail", subject: "Assunto", message: "Mensagem" };

function validate(data: FormData): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  const value = (key: Field) => String(data.get(key) ?? "").trim();
  if (!value("name")) errors.name = "Escreva seu nome.";
  if (!value("email")) errors.email = "Escreva seu e-mail.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "Confira o e-mail: falta algo como nome@dominio.com.";
  if (!value("subject")) errors.subject = "Diga em poucas palavras o assunto.";
  if (!value("message")) errors.message = "Conte um pouco do que você quer conversar.";
  return errors;
}

/**
 * "Vamos conversar?" — the closing scene of the home page and the opening
 * scene of the contact page (page), where it starts lower to clear the logo
 * and the navigation.
 */
export function ContactSection({ page = false }: { page?: boolean }) {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [prepared, setPrepared] = useState(false);
  const Heading = page ? "h1" : "h2";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    const first = (Object.keys(LABELS) as Field[]).find((key) => found[key]);
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const body = `Nome: ${data.get("name")}\nE-mail: ${data.get("email")}\n\n${data.get("message")}`;
    window.location.href = `mailto:${AKEDAH_EMAIL}?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  const field = (key: Field, type = "text") => {
    const id = `ak-${key}`;
    const error = errors[key];
    const props = {
      id,
      name: key,
      required: true,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${id}-error` : undefined,
      onInput: () => error && setErrors((all) => ({ ...all, [key]: undefined })),
    };
    return (
      <div className="ak-field" data-invalid={error ? "" : undefined}>
        <label htmlFor={id}>{LABELS[key]}</label>
        {key === "message" ? (
          <textarea {...props} rows={3} maxLength={4000} />
        ) : (
          <input
            {...props}
            type={type}
            maxLength={key === "email" ? 200 : 180}
            autoComplete={key === "name" ? "name" : key === "email" ? "email" : "off"}
          />
        )}
        {error && (
          <p id={`${id}-error`} className="ak-error">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <Section
      id="contato"
      h={page ? 880 : 840}
      tone="cream"
      label="Vamos conversar?"
      deco={[
        { s: "bean", c: "sand", x: -90, y: 0, w: 780, b: true, drift: 40, spin: 6 },
        { s: "pebble", c: "brown", x: 1210, y: -70, w: 230, b: true, r: -20, drift: 70, spin: 26 },
        { s: "stripes", c: "orange", x: 560, y: page ? 150 : 110, w: 96, drift: 90, spin: 40, lg: true },
      ]}
    >
      <At x={100} y={page ? 160 : 110} w={560} className="ak-stack">
        <span data-reveal="rise" data-at="0">
          <Tag>Contato</Tag>
        </span>
        <Heading className="ak-display" data-reveal="lines" data-at="0.05">
          <Line>Vamos</Line> <Line>conversar?</Line>
        </Heading>
        <p className="ak-copy" data-reveal="rise" data-at="0.35">
          Ideias, parcerias ou uma boa história. O próximo papo pode começar com você.
        </p>
      </At>
      {/* A little narrower than before, so the form reads lighter. */}
      <At x={800} y={page ? 130 : 90} w={460} as="div" data-reveal="rise" data-at="0.25">
        <form className="ak-card ak-form ak-form--compact" onSubmit={submit} noValidate aria-label="Contato por e-mail">
          {field("name")}
          {field("email", "email")}
          {field("subject")}
          {field("message")}
          <button className="ak-btn ak-btn--orange" type="submit" aria-describedby="ak-send-help">
            Enviar mensagem <ArrowRight aria-hidden="true" />
          </button>
          <p id="ak-send-help" className="ak-form-help">
            Abre seu aplicativo de e-mail para concluir o envio.
          </p>
          {prepared && (
            <p role="status" className="ak-form-status">
              Mensagem preparada. Conclua o envio no seu aplicativo de e-mail ou fale conosco pelo WhatsApp.
            </p>
          )}
          <a className="ak-text-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Prefere conversar pelo WhatsApp?
          </a>
        </form>
      </At>
      <At x={90} y={page ? 470 : 396} w={page ? 430 : 460} data-depth="0.08">
        <Stage art="hosts-contact" flip at={0.45} />
        <Art name="hosts-contact" alt="O apresentador do Akedah Podcast acenando ao microfone, cercado de mensagens" data-reveal="art" data-at="0.3" />
      </At>
    </Section>
  );
}
