import { useState } from "react";
import { localePath } from "./i18n";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xyegwrqj";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "Private order",
  orderNumber: "",
  message: "",
  _gotcha: "",
};

const contactText = {
  en: { eyebrow: "Contact the studio", title: "Let’s begin with a conversation.", intro: "Ask about a piece, request a private order, or tell us what you have in mind. Every message is read by a real person close to the collection.", services: "NODÉ Client Services", response: "Response time", responseCopy: "We normally respond within one to two business days, Monday through Friday.", private: "Private orders", privateCopy: "Include your preferred length, colors, occasion and timing. We will guide you through the possibilities.", first: "First name", last: "Last name", phone: "Phone", subject: "Subject", order: "Order number", applicable: "If applicable", message: "Your message", consent: "I agree that LIC International Inc. may use my information to respond to this request, as described in the", privacy: "Privacy Notice", sending: "Sending…", send: "Send message", required: "Fields marked * are required.", success: "Thank you. Your message has been sent to our studio. We will reply as soon as possible.", error: "We could not send your message. Please call us instead.", options: [["Private order", "Private order"], ["Product question", "Product question"], ["Existing order", "Existing order"], ["Press & partnership", "Press & partnership"], ["Other", "Other"]] },
  es: { eyebrow: "Contacta con el estudio", title: "Empecemos con una conversación.", intro: "Pregunta por una pieza, solicita un pedido privado o cuéntanos qué tienes en mente. Cada mensaje es leído por una persona cercana a la colección.", services: "Atención al cliente NODÉ", response: "Tiempo de respuesta", responseCopy: "Respondemos normalmente en uno o dos días laborables, de lunes a viernes.", private: "Pedidos privados", privateCopy: "Incluye el largo, los colores, la ocasión y la fecha que prefieres. Te guiaremos entre las posibilidades.", first: "Nombre", last: "Apellido", phone: "Teléfono", subject: "Asunto", order: "Número de pedido", applicable: "Si corresponde", message: "Tu mensaje", consent: "Acepto que LIC International Inc. utilice mis datos para responder a esta solicitud, según se describe en el", privacy: "Aviso de Privacidad", sending: "Enviando…", send: "Enviar mensaje", required: "Los campos marcados con * son obligatorios.", success: "Gracias. Tu mensaje ha sido enviado a nuestro estudio. Responderemos lo antes posible.", error: "No pudimos enviar tu mensaje. Llámanos para ayudarte.", options: [["Private order", "Pedido privado"], ["Product question", "Pregunta sobre un producto"], ["Existing order", "Pedido existente"], ["Press & partnership", "Prensa y colaboraciones"], ["Other", "Otro"]] },
};

export default function ContactPage({ locale }) {
  const t = contactText[locale];
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submitForm(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(formElement),
      });
      const result = await response.json();
      if (!response.ok) {
        const formspreeError = result.errors?.map((error) => error.message).join(" ");
        throw new Error(locale === "es" ? t.error : formspreeError || result.error || t.error);
      }

      setStatus("success");
      setFeedback(t.success);
      setForm(initialForm);
      formElement.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(error.message || t.error);
    }
  }

  const fieldClass = "mt-2 w-full border border-[#4a382b] bg-[#130f0d] px-4 py-3.5 text-sm text-[#f5eadc] outline-none transition placeholder:text-[#725f50] focus:border-[#b48b57]";
  const labelClass = "text-[10px] uppercase tracking-[.26em] text-[#b9a796]";

  return (
    <>
      <section className="border-b border-[#34271f] bg-[#130f0d] px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">{t.eyebrow}</p><h1 className="mt-6 font-serif text-6xl leading-[.92] tracking-[-.045em] text-[#f6eadb] md:text-8xl">{t.title}</h1>
          </div>
          <p className="max-w-lg text-base leading-8 text-[#b8a797]">{t.intro}</p>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <aside>
            <p className="text-[10px] uppercase tracking-[.36em] text-[#b8935c]">LIC International Inc.</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#f1e2d0]">{t.services}</h2>
            <div className="mt-8 h-px w-16 bg-[#8c6941]" />
            <address className="mt-8 not-italic text-sm leading-7 text-[#ad9d8e]">
              1515 Plume Grass Pl<br />
              Round Rock, TX 78665<br />
              U.S.A.
            </address>
            <a href="tel:+16197071357" className="mt-6 inline-block font-serif text-2xl text-[#e7cfac] transition hover:text-[#d8b174]">(619) 707-1357</a>
            <div className="mt-12 border-t border-[#3a2b22] pt-8">
              <p className="text-[10px] uppercase tracking-[.3em] text-[#cbb69f]">{t.response}</p><p className="mt-3 text-sm leading-7 text-[#8f7d6d]">{t.responseCopy}</p>
            </div>
            <div className="mt-8 border-t border-[#3a2b22] pt-8">
              <p className="text-[10px] uppercase tracking-[.3em] text-[#cbb69f]">{t.private}</p><p className="mt-3 text-sm leading-7 text-[#8f7d6d]">{t.privateCopy}</p>
            </div>
          </aside>

          <div className="border border-[#3b2d23] bg-[#18120f] p-6 md:p-10 lg:p-12">
            <form action={FORMSPREE_ENDPOINT} method="POST" onSubmit={submitForm}>
              <div className="grid gap-6 md:grid-cols-2">
                <label className={labelClass}>{t.first} *<input required autoComplete="given-name" name="firstName" value={form.firstName} onChange={updateField} maxLength={80} className={fieldClass} /></label><label className={labelClass}>{t.last} *<input required autoComplete="family-name" name="lastName" value={form.lastName} onChange={updateField} maxLength={80} className={fieldClass} /></label>
                <label className={labelClass}>Email *<input required type="email" autoComplete="email" name="email" value={form.email} onChange={updateField} maxLength={160} className={fieldClass} /></label>
                <label className={labelClass}>{t.phone}<input type="tel" autoComplete="tel" name="phone" value={form.phone} onChange={updateField} maxLength={40} className={fieldClass} /></label><label className={labelClass}>{t.subject} *
                  <select required name="subject" value={form.subject} onChange={updateField} className={fieldClass}>
                    {t.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
                <label className={labelClass}>{t.order}<input name="orderNumber" value={form.orderNumber} onChange={updateField} maxLength={60} placeholder={t.applicable} className={fieldClass} /></label>
              </div>
              <label className={`${labelClass} mt-6 block`}>{t.message} *<textarea required name="message" value={form.message} onChange={updateField} minLength={10} maxLength={4000} rows={8} className={`${fieldClass} resize-y`} /></label>
              <input type="hidden" name="_subject" value={locale === "es" ? "Nueva solicitud desde el sitio web de NODÉ" : "New inquiry from the NODÉ website"} />
              <input type="hidden" name="language" value={locale === "es" ? "Español" : "English"} />
              <label className="absolute -left-[9999px]" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" name="_gotcha" value={form._gotcha} onChange={updateField} /></label>
              <label className="mt-6 flex items-start gap-3 text-xs leading-6 text-[#8f7d6d]">
                <input required type="checkbox" name="privacyConsent" value="accepted" className="mt-1 accent-[#d8b174]" />
                <span>{t.consent} <a href={localePath(locale, "/privacy")} className="text-[#d8b174] underline underline-offset-4">{t.privacy}</a>.</span>
              </label>
              <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
                <button disabled={status === "sending"} className="inline-flex min-w-[210px] items-center justify-center bg-[#d8b174] px-8 py-4 text-[10px] uppercase tracking-[.3em] text-[#130e0b] transition hover:bg-[#e3c38f] disabled:cursor-wait disabled:opacity-60">{status === "sending" ? t.sending : t.send}</button><p aria-live="polite" className={`text-sm leading-6 ${status === "success" ? "text-[#c8d6b5]" : status === "error" ? "text-[#efb8ae]" : "text-[#7f6d5e]"}`}>{feedback || t.required}</p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
