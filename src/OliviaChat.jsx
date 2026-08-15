import { useEffect, useMemo, useRef, useState } from "react";

const CLIENT_CODE = "nodejewelry";
const API_BASE = "https://olivia-ai.o7digital.com";

const TEXT = {
  en: {
    subtitle: "NODÉ Jewelry assistant · Online",
    bubble: "Need help?",
    intro: "Hello, I’m Olivia AI. I can help you discover NODÉ jewelry, collections, availability and private orders.",
    placeholder: "Write your question...",
    details: "Leave your details and request so the NODÉ team can follow up.",
    firstName: "First name", lastName: "Last name", email: "Email", phone: "Phone", need: "Your request",
    sendDetails: "Send details",
    detailsSent: "Thank you. Your details were sent. I can continue helping without asking for them again.",
    error: "I could not send the message. Please try again.",
    consent: "I accept the Privacy Notice to receive assistance from NODÉ.", privacy: "Privacy Notice",
  },
  es: {
    subtitle: "Asistente de Joyería NODÉ · En línea",
    bubble: "¿Necesitas ayuda?",
    intro: "Hola, soy Olivia AI. Puedo ayudarte a descubrir la joyería NODÉ, sus colecciones, disponibilidad y pedidos privados.",
    placeholder: "Escribe tu pregunta...",
    details: "Déjanos tus datos y solicitud para que el equipo NODÉ pueda dar seguimiento.",
    firstName: "Nombre", lastName: "Apellido", email: "Email", phone: "Teléfono", need: "Tu necesidad",
    sendDetails: "Enviar datos",
    detailsSent: "Gracias. Tus datos fueron enviados. Puedo seguir ayudándote sin volver a pedirlos.",
    error: "No pude enviar el mensaje. Intenta nuevamente.",
    consent: "Acepto el Aviso de Privacidad para recibir atención de NODÉ.", privacy: "Aviso de Privacidad",
  },
};

export default function OliviaChat({ locale = "en" }) {
  const language = locale === "es" ? "es" : "en";
  const t = useMemo(() => TEXT[language], [language]);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: t.intro }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [lead, setLead] = useState({ firstName: "", lastName: "", email: "", phone: "", need: "" });
  const visitorRef = useRef("");
  const conversationRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (document.querySelector('script[data-olivia-floating-theme]')) return;
    const script = document.createElement("script");
    script.src = "https://olivia-ai.o7digital.com/olivia-floating-theme.js";
    script.defer = true;
    script.dataset.oliviaFloatingTheme = "true";
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    let visitorId = localStorage.getItem("olivia_nodejewelry_visitor");
    if (!visitorId) {
      visitorId = `nodejewelry-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      localStorage.setItem("olivia_nodejewelry_visitor", visitorId);
    }
    visitorRef.current = visitorId;
  }, []);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, open]);

  function context() {
    return { pageUrl: window.location.href, pageTitle: document.title, language, lead, siteCode: CLIENT_CODE, source: "website-chat" };
  }

  async function saveVisitorMessage(content, metadata = {}) {
    const visitorName = `${lead.firstName} ${lead.lastName}`.trim() || "NODÉ visitor";
    const response = await fetch(`${API_BASE}/api/widget/conversations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientCode: CLIENT_CODE, visitorId: visitorRef.current, visitorName,
        email: lead.email || undefined, phone: lead.phone || undefined,
        source: "website-chat", language, content,
        metadata: { ...context(), name: visitorName, necesidad: lead.need, need: lead.need, ...metadata },
      }),
    });
    if (!response.ok) throw new Error("conversation_failed");
    const data = await response.json();
    conversationRef.current = data?.conversation?.id || conversationRef.current;
  }

  async function saveAiMessage(content) {
    await fetch(`${API_BASE}/api/widget/conversations`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientCode: CLIENT_CODE, visitorId: visitorRef.current, content, model: "olivia-ai" }),
    }).catch(() => undefined);
  }

  async function sendLead(event) {
    event.preventDefault();
    if (!lead.firstName || !lead.email || !lead.phone || !lead.need || loading) return;
    setLoading(true);
    try {
      const summary = `${lead.firstName} ${lead.lastName} · ${lead.email} · ${lead.phone} · ${t.need}: ${lead.need}`;
      await saveVisitorMessage(summary, { type: "lead", leadStatus: "captured" });
      setLeadSent(true);
      setMessages((current) => [...current, { role: "user", content: summary }, { role: "assistant", content: t.detailsSent }]);
    } catch { setMessages((current) => [...current, { role: "assistant", content: t.error }]); }
    finally { setLoading(false); }
  }

  async function sendMessage(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((current) => [...current, { role: "user", content: text }]);
    setLoading(true);
    try {
      await saveVisitorMessage(text, { type: "question", leadCaptured: leadSent });
      const response = await fetch(`${API_BASE}/api/olivia/chat`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientCode: CLIENT_CODE, message: text, language, conversationId: conversationRef.current, metadata: context() }),
      });
      if (!response.ok) throw new Error("chat_failed");
      const data = await response.json();
      const reply = data.reply || t.error;
      setMessages((current) => [...current, { role: "assistant", content: reply }]);
      await saveAiMessage(reply);
    } catch { setMessages((current) => [...current, { role: "assistant", content: t.error }]); }
    finally { setLoading(false); }
  }

  return <div className="node-olivia" data-client-code={CLIENT_CODE}>
    {open && <section className="node-olivia-panel" aria-label="Olivia AI">
      <header><div><strong>Olivia AI</strong><span className="node-olivia-status">{t.subtitle}</span></div><button type="button" onClick={() => setOpen(false)} aria-label="Close">×</button></header>
      <div className="node-olivia-messages">
        {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`node-olivia-message ${message.role}`}>{message.content}</div>)}
        {loading && <div className="node-olivia-message assistant">…</div>}<div ref={endRef} />
      </div>
      {!leadSent && <form className="node-olivia-lead" onSubmit={sendLead}>
        <p>{t.details}</p><div className="node-olivia-grid">
          <input required placeholder={t.firstName} value={lead.firstName} onChange={(e) => setLead({ ...lead, firstName: e.target.value })} />
          <input placeholder={t.lastName} value={lead.lastName} onChange={(e) => setLead({ ...lead, lastName: e.target.value })} />
          <input required type="email" placeholder={t.email} value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
          <input required placeholder={t.phone} value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} />
          <textarea required rows="3" placeholder={t.need} value={lead.need} onChange={(e) => setLead({ ...lead, need: e.target.value })} />
        </div><label><input required type="checkbox" /> <span>{t.consent} <a href={locale === "es" ? "/es/privacy" : "/privacy"}>{t.privacy}</a></span></label>
        <button type="submit" disabled={loading}>{t.sendDetails}</button>
      </form>}
      <form className="node-olivia-compose" onSubmit={sendMessage}><input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.placeholder} /><button disabled={loading || !input.trim()}>›</button></form>
    </section>}
    <button className="node-olivia-bubble" type="button" onClick={() => setOpen((value) => !value)}><span>O</span><strong>Olivia</strong><em>{t.bubble}</em></button>
  </div>;
}
