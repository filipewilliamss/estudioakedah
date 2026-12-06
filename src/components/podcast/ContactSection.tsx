import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { AKEDAH_EMAIL, WHATSAPP_URL } from "@/data/services";
import { Art, At, Decor, FlowSection, Line, Tag } from "./kit";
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
 * scene of the contact page. It sits on the master canvas slice 5260–6000.
 */
export function ContactSection({ page = false, y = [5260, 6000] }: { page?: boolean; y?: [number, number] }) {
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
          <textarea {...props} rows={4} maxLength={4000} />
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
    <FlowSection id="contato" y={y} tone="light" next="footer" label="Vamos conversar?">
      {/* As the page's opening scene it starts lower, clear of the header. */}
      <At x={100} y={page ? 118 : 84} w={560} className="ak-stack">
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
      <At x={742} y={page ? 100 : 56} w={530} as="div" data-reveal="rise" data-at="0.25">
        <form className="ak-card ak-form" onSubmit={submit} noValidate aria-label="Contato por e-mail">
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
      <At x={70} y={page ? 436 : 386} w={530} data-depth="0.08">
        <Stage art="hosts-contact" flip at={0.45} />
        <Art name="hosts-contact" alt="Apresentadores do Akedah Podcast trocando mensagens e ideias" data-reveal="art" data-at="0.3" />
      </At>
      {!page && <Decor name="contact-sun" x={1176} y={-170} w={168} rot={0} depth={0.25} />}
    </FlowSection>
  );
}
