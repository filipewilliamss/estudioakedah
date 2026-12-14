import { useState, type FormEvent, type ReactNode } from "react";
import { WHATSAPP_URL } from "@/data/services";
import { SocialIcon } from "./social";

/*
 * The guest sign-up form. There is no server behind it: it opens the team's
 * WhatsApp with the application written out, and says so next to the button.
 */

type Errors = Record<string, string | undefined>;
type Rule = (value: string) => string | undefined;

function useForm(rules: Record<string, Rule>) {
  const [errors, setErrors] = useState<Errors>({});
  const check = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const found: Errors = {};
    for (const [name, rule] of Object.entries(rules)) found[name] = rule(String(data.get(name) ?? "").trim());
    setErrors(found);
    const first = Object.keys(rules).find((name) => found[name]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return null;
    }
    return data;
  };
  const clear = (name: string) => errors[name] && setErrors((all) => ({ ...all, [name]: undefined }));
  return { errors, check, clear };
}

function Field({
  name,
  label,
  error,
  onInput,
  hint,
  wide = false,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  onInput: () => void;
  hint?: string;
  wide?: boolean;
  children: (props: Record<string, unknown>) => ReactNode;
}) {
  const id = `ak-${name}`;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`ak-field${wide ? " ak-field--wide" : ""}`} data-invalid={error ? "" : undefined}>
      <label htmlFor={id}>{label}</label>
      {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": described, onInput })}
      {hint && (
        <p id={`${id}-hint`} className="ak-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="ak-error">
          {error}
        </p>
      )}
    </div>
  );
}

const required = (message: string): Rule => (value) => (value ? undefined : message);

const phone: Rule = (value) =>
  !value ? "Escreva seu WhatsApp com DDD." : value.replace(/\D/g, "").length >= 10 ? undefined : "Confira o número: use o DDD e o número completo.";

/**
 * "Quero ser convidado": the questions the team needs to qualify a guest.
 * The answers go to the team's WhatsApp, written out.
 */
export function GuestForm() {
  const { errors, check, clear } = useForm({
    gname: required("Escreva seu nome."),
    gphone: phone,
    garea: required("Conte em poucas palavras o que você faz."),
    gstory: required("Conte qual história você quer levar ao podcast."),
  });
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = check(event.currentTarget);
    if (!data) return;
    const text = [
      "Olá! Quero me inscrever para ser convidado do Akedah Podcast.",
      "",
      `Nome: ${data.get("gname")}`,
      `WhatsApp: ${data.get("gphone")}`,
      `Instagram ou site: ${String(data.get("glink") || "não informado")}`,
      `O que faço: ${data.get("garea")}`,
      `História que quero contar: ${data.get("gstory")}`,
    ].join("\n");
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className="ak-form ak-form--guest" onSubmit={submit} noValidate aria-label="Inscrição para ser convidado">
      <Field name="gname" label="Nome" error={errors.gname} onInput={() => clear("gname")}>
        {(p) => <input {...p} type="text" required maxLength={180} autoComplete="name" />}
      </Field>
      <Field name="gphone" label="WhatsApp com DDD" error={errors.gphone} onInput={() => clear("gphone")}>
        {(p) => <input {...p} type="tel" required maxLength={30} autoComplete="tel" inputMode="tel" />}
      </Field>
      <Field name="glink" label="Instagram ou site" hint="Opcional. Ajuda a equipe a conhecer seu trabalho." onInput={() => undefined}>
        {(p) => <input {...p} type="text" maxLength={200} />}
      </Field>
      <Field name="garea" label="O que você faz" error={errors.garea} onInput={() => clear("garea")}>
        {(p) => <input {...p} type="text" required maxLength={180} />}
      </Field>
      <Field name="gstory" label="Que história você quer contar?" error={errors.gstory} onInput={() => clear("gstory")} wide>
        {(p) => <textarea {...p} required rows={3} maxLength={2000} />}
      </Field>
      <div className="ak-form-end">
        <button className="ak-btn ak-btn--orange" type="submit" aria-describedby="ak-guest-help">
          <SocialIcon name="whatsapp" /> Enviar inscrição
        </button>
        <p id="ak-guest-help" className="ak-form-help">
          Abre o WhatsApp da equipe com sua inscrição pronta para enviar.
        </p>
      </div>
      {sent && (
        <p role="status" className="ak-form-status">
          Inscrição aberta no WhatsApp. Envie a mensagem por lá para a equipe receber.
        </p>
      )}
    </form>
  );
}
