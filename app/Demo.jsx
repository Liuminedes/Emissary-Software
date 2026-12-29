"use client";
// Demo interactiva con datos de prueba. Sigue la app real de Emissary (repo Emissary 1.7.0):
// mismos módulos, flujo de bloques sin IA con simulador, «escribiendo…» antes de responder,
// tomar el control / devolver al bot, catálogo con versiones y foto, leads por etapa y difusiones con baja.
import { useState } from "react";
import {
  CakeSlice, Check, Cookie, Download, FileSpreadsheet, Hand, Inbox, LayoutDashboard, MessageSquare, Plus, RotateCcw, Send, ShoppingBag, Users, X,
} from "lucide-react";
import { DEMO } from "./content";

/* ---------- datos de prueba ---------- */
const BUSINESS = "Antojos de Sofi";
const SEED_PRODUCTS = [
  { id: 1, nombre: "Torta de chocolate", versiones: [["Media libra", 38000], ["Una libra", 65000]], promo: "Velitas gratis", tono: "#7c2d12", icon: "cake", on: true },
  { id: 2, nombre: "Cheesecake de frutos rojos", versiones: [["Porción", 12000], ["Entero", 72000]], promo: "", tono: "#be123c", icon: "cake", on: true },
  { id: 3, nombre: "Caja de brownies", versiones: [["6 unidades", 24000], ["12 unidades", 45000]], promo: "", tono: "#78350f", icon: "cookie", on: true },
  { id: 4, nombre: "Alfajores", versiones: [["Caja de 8", 20000]], promo: "", tono: "#a16207", icon: "cookie", on: false },
];
const NEW_PRODUCT = { id: 5, nombre: "Galletas de avena", versiones: [["Paquete de 6", 15000]], promo: "", tono: "#854d0e", icon: "cookie", on: true };

const STAGES = {
  nuevo: { label: "Nuevo", cls: "bg-[#dbeafe] text-[#1e40af]", bar: "#3b82f6" },
  cotizando: { label: "Cotizando", cls: "bg-[#fef3c7] text-[#92400e]", bar: "#f59e0b" },
  negociacion: { label: "Negociación", cls: "bg-[#f3e8ff] text-[#6b21a8]", bar: "#a855f7" },
  cerrado: { label: "Cerrado", cls: "bg-[#dcfce7] text-[#166534]", bar: "#10b981" },
  perdido: { label: "Perdido", cls: "bg-[#ffe4e6] text-[#9f1239]", bar: "#f43f5e" },
};
const SEED_LEADS = [
  { id: 1, nombre: "Camila Rojas", tel: "300 000 0001", interes: "Torta de chocolate", fecha: "Sábado", etapa: "nuevo", dias: 0, notas: [] },
  { id: 2, nombre: "Andrés Peña", tel: "300 000 0002", interes: "Caja de brownies", fecha: "Viernes", etapa: "cotizando", dias: 2, notas: ["Pidió domicilio al norte"] },
  { id: 3, nombre: "Laura Gómez", tel: "300 000 0003", interes: "Cheesecake de frutos rojos", fecha: "Domingo", etapa: "negociacion", dias: 5, notas: [] },
  { id: 4, nombre: "Daniela Ruiz", tel: "300 000 0004", interes: "Torta de chocolate", fecha: "Cumpleaños 14", etapa: "cerrado", dias: 12, notas: ["Pagó por transferencia"] },
  { id: 5, nombre: "Santiago López", tel: "300 000 0005", interes: "Alfajores", fecha: "Sin fecha", etapa: "perdido", dias: 20, notas: [] },
  { id: 6, nombre: "Valentina Ortiz", tel: "300 000 0006", interes: "Caja de brownies", fecha: "Sin fecha", etapa: "cerrado", dias: 34, notas: [] },
];
const SEED_CHATS = [
  { id: 1, nombre: "Camila Rojas", modo: "bot", msgs: [["cliente", "Hola, ¿tienen tortas para este sábado?"], ["bot", "¡Hola! 👋 Soy el asistente de *Antojos de Sofi*. ¿Qué quieres hacer?"], ["cliente", "2"], ["bot", "¿Qué quieres pedir? 🍰"], ["cliente", "Torta de chocolate de una libra"]], t: "10:42" },
  { id: 2, nombre: "Laura Gómez", modo: "pide", msgs: [["cliente", "4"], ["bot", "¡Claro! 💬 Ya te atiende Sofi personalmente."], ["cliente", "¿La puedo pedir sin azúcar?"]], t: "10:15" },
  { id: 3, nombre: "Andrés Peña", modo: "asesor", msgs: [["cliente", "¿Cuánto vale el domicilio al norte?"], ["yo", "Hola Andrés, te queda en $6.000. ¿Te lo mando el viernes?"]], t: "Ayer" },
];
const SEED_FLOW = {
  welcome: { label: "Bienvenida y menú", text: "¡Hola! 👋 Soy el asistente de *Antojos de Sofi*. ¿Qué quieres hacer?", options: ["Ver la carta", "Hacer un pedido", "Horarios y domicilios", "Hablar con Sofi"] },
  pedido: { label: "Pedido", text: "¿Qué quieres pedir? 🍰" },
  fecha: { label: "Fecha de entrega", text: "¿Para qué fecha lo necesitas? 📅" },
  nombre: { label: "Nombre", text: "¡Ya casi! ¿A nombre de quién lo dejamos? ✍️" },
  despedida: { label: "Despedida", text: "¡Listo, {{nombre}}! 🎉 Sofi te confirma el pedido y el valor en un momento." },
  horarios: { label: "Horarios y domicilios", text: "Atendemos de lunes a sábado, de 8 a. m. a 6 p. m. 🛵 Hacemos domicilios en toda la ciudad." },
  asesor: { label: "Contacto directo", text: "¡Claro! 💬 Ya te atiende Sofi personalmente." },
};
const TARGETS = ["carta", "pedido", "horarios", "asesor"];
const LABEL = { carta: "Carta (tu catálogo)", pedido: "Pedido", horarios: "Horarios y domicilios", asesor: "Contacto directo" };
const WEEK = [["L", 18], ["M", 24], ["M", 15], ["J", 30], ["V", 27], ["S", 35], ["D", 12]];

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inbox", label: "Conversaciones", icon: Inbox },
  { id: "mensajes", label: "Mensajes", icon: MessageSquare },
  { id: "catalogo", label: "Catálogo", icon: ShoppingBag },
  { id: "leads", label: "Leads", icon: Users },
  { id: "difusiones", label: "Difusiones", icon: Send },
];

const cop = (n) => `$${Math.round(n).toLocaleString("es-CO")}`;
const desde = (p) => Math.min(...p.versiones.map((v) => v[1]));
const initials = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);

/* ---------- motor del bot (pregunta y respuesta, sin IA) ---------- */
const menuText = (f) => `${f.welcome.text}\n\n${f.welcome.options.map((o, i) => `*${i + 1}.* ${o}`).join("\n")}`;
const VOLVER = "\n\nEscribe *MENÚ* para volver.";
// Devuelve las respuestas del bot y el nuevo estado de la conversación.
function step(flow, products, state, input) {
  const t = input.trim().toLowerCase();
  const n = parseInt(t, 10);
  const enter = (id, data = state.data) => {
    if (id === "carta") {
      const on = products.filter((p) => p.on);
      return { replies: [`🍰 *Nuestra carta*\n\n${on.map((p, i) => `*${i + 1}.* ${p.nombre} · desde ${cop(desde(p))}`).join("\n")}\n\nEscribe el número para ver el detalle.`], node: "carta", data };
    }
    if (id === "pedido" && data.interes) return { replies: [`¡Buena elección! ${flow.fecha.text}`], node: "fecha", data };
    if (id === "horarios") return { replies: [flow.horarios.text + VOLVER], node: "horarios", data };
    if (id === "asesor") return { replies: [flow.asesor.text], node: "asesor", data, effect: "handoff" };
    return { replies: [flow[id].text], node: id, data };
  };
  if (!state.node || ["hola", "menu", "menú", "inicio"].includes(t)) return { replies: [menuText(flow)], node: "welcome", data: {} };
  if (state.node === "welcome") return n >= 1 && n <= 4 ? enter(TARGETS[n - 1]) : { replies: ["No te entendí 🙈 Responde con el número de una opción."], node: "welcome", data: state.data };
  if (state.node === "carta") {
    const p = products.filter((x) => x.on)[n - 1];
    if (!p) return { replies: ["Escribe el número de un producto de la carta." + VOLVER], node: "carta", data: state.data };
    return {
      replies: [{ photo: p }, `*${p.nombre}*\n${p.versiones.map(([v, c]) => `${v}: ${cop(c)}`).join("\n")}${p.promo ? `\n🎁 ${p.promo}` : ""}\n\n¿Lo pedimos? Escribe *2* para hacer el pedido.${VOLVER}`],
      node: "detalle", data: { ...state.data, interes: p.nombre },
    };
  }
  if (state.node === "detalle" && t === "2") return enter("pedido");
  if (state.node === "pedido") return enter("fecha", { ...state.data, interes: input.trim() });
  if (state.node === "fecha") return enter("nombre", { ...state.data, fecha: input.trim() });
  if (state.node === "nombre") {
    const data = { ...state.data, nombre: input.trim() };
    return { replies: [flow.despedida.text.replaceAll("{{nombre}}", data.nombre.split(" ")[0])], node: "fin", data, effect: "lead" };
  }
  return { replies: ["Escribe *MENÚ* para ver las opciones."], node: state.node, data: state.data };
}

/* ---------- piezas ---------- */
const Card = ({ children, className = "" }) => <div className={`rounded-xl border border-[var(--app-line)] bg-[var(--app-paper)] ${className}`}>{children}</div>;
const Label = ({ children }) => <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--app-greige)]">{children}</p>;
const Title = ({ t, s, children }) => (
  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
    <div><h3 className="text-[19px] font-bold tracking-tight">{t}</h3>{s && <p className="mt-0.5 text-[13px] text-[var(--app-greige)]">{s}</p>}</div>
    {children}
  </div>
);
const Btn = ({ children, onClick, tone = "dark", disabled, label, type = "button" }) => (
  <button type={type} onClick={onClick} disabled={disabled} aria-label={label}
    className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[12px] font-medium disabled:opacity-40 ${{ violet: "bg-[#7C3AED] text-white hover:bg-[#6D28D9]", ghost: "border border-[var(--app-line)] bg-[var(--app-paper)] text-[var(--app-gink)] hover:bg-[var(--app-muted)]", dark: "bg-[var(--app-ink)] text-[var(--app-paper)]" }[tone]}`}>
    {children}
  </button>
);
const Stage = ({ k }) => <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${STAGES[k].cls}`}>{STAGES[k].label}</span>;
const MODO = { bot: ["Bot", "bg-[#7C3AED]/12 text-[#6D28D9] dark:text-[#C4B5FD]"], pide: ["Pide asesor", "bg-[#fef3c7] text-[#92400e]"], asesor: ["Asesor", "bg-[#dcfce7] text-[#166534]"] };
const Modo = ({ m }) => <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${MODO[m][1]}`}>{MODO[m][0]}</span>;
const ProductTile = ({ p, size = 44 }) => {
  const Icon = p.icon === "cake" ? CakeSlice : Cookie;
  return <span className="grid shrink-0 place-items-center rounded-lg" style={{ width: size, height: size, background: `linear-gradient(135deg, ${p.tono}, ${p.tono}aa)` }}><Icon size={size * 0.48} className="text-white/90" aria-hidden="true" /></span>;
};
// *negrita* como en WhatsApp
const Rich = ({ text }) => text.split(/(\*[^*\n]+\*)/g).map((s, i) => (s.startsWith("*") && s.endsWith("*") && s.length > 2 ? <b key={i}>{s.slice(1, -1)}</b> : s));
const Bubble = ({ from, children }) => (
  <div className={`flex ${from === "cliente" ? "justify-end" : "justify-start"}`}>
    <div className={`max-w-[85%] whitespace-pre-line rounded-lg px-2.5 py-1.5 text-[12.5px] leading-[1.4] shadow-sm ${from === "cliente" ? "rounded-tr-none bg-[#D9FDD3] text-[#111b21] dark:bg-[#005C4B] dark:text-[#e9edef]" : from === "yo" ? "rounded-tl-none bg-[#ede9fe] text-[#2e1065]" : "rounded-tl-none bg-white text-[#111b21] dark:bg-[#202C33] dark:text-[#e9edef]"}`}>
      {children}
    </div>
  </div>
);

export default function Demo() {
  const [view, setView] = useState("dashboard");
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [leads, setLeads] = useState(SEED_LEADS);
  const [chats, setChats] = useState(SEED_CHATS);
  const [flow, setFlow] = useState(SEED_FLOW);
  const [saved, setSaved] = useState(SEED_FLOW);
  const [sel, setSel] = useState("welcome");
  const [botOn, setBotOn] = useState(true);
  const [toast, setToast] = useState("");
  // simulador
  const [sim, setSim] = useState({ msgs: [], node: null, data: {}, handoff: false });
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  // conversaciones
  const [openChat, setOpenChat] = useState(2);
  const [reply, setReply] = useState("");
  // leads
  const [etapa, setEtapa] = useState("todos");
  const [openLead, setOpenLead] = useState(1);
  const [nota, setNota] = useState("");
  // difusiones
  const [seg, setSeg] = useState({ etapa: "", interes: "", dias: 0 });
  const [bajas, setBajas] = useState(["300 000 0005"]);
  const [registradas, setRegistradas] = useState([{ id: 1, nota: "Promoción de amor y amistad", n: 3, cuando: "Hace 9 días" }]);

  const say = (m) => { setToast(m); setTimeout(() => setToast(""), 2600); };
  const dirty = JSON.stringify(flow) !== JSON.stringify(saved);
  const vacio = Object.entries(flow).find(([, b]) => !b.text.trim() || b.options?.some((o) => !o.trim()));
  const nuevos = leads.filter((l) => l.etapa === "nuevo").length;
  const piden = chats.filter((c) => c.modo === "pide").length;

  /* simulador */
  const pushSim = (patch) => setSim((s) => ({ ...s, ...patch, msgs: [...s.msgs, ...(patch.msgs || [])] }));
  const sendSim = (text) => {
    if (!text.trim() || typing) return;
    setDraft("");
    const mine = [{ from: "cliente", text }];
    if (!botOn) return pushSim({ msgs: [...mine, { from: "sys", text: "El bot está en pausa: nadie responde automáticamente." }] });
    if (sim.handoff) return pushSim({ msgs: [...mine, { from: "sys", text: "Sofi atiende este chat: el bot ya no responde aquí." }] });
    pushSim({ msgs: mine });
    const r = step(flow, products, sim, text);
    setTyping(true);
    // Igual que el bot real: espera un momento y muestra «escribiendo…» antes de contestar
    setTimeout(() => {
      setTyping(false);
      pushSim({ msgs: r.replies.map((x) => (typeof x === "string" ? { from: "bot", text: x } : { from: "bot", photo: x.photo })), node: r.node, data: r.data, handoff: r.effect === "handoff" });
      if (r.effect === "lead") {
        const id = Math.max(...leads.map((l) => l.id)) + 1;
        setLeads((ls) => [{ id, nombre: r.data.nombre, tel: "300 000 0099", interes: r.data.interes, fecha: r.data.fecha, etapa: "nuevo", dias: 0, notas: [] }, ...ls]);
        setOpenLead(id);
        say("Pedido anotado: ya está en Leads como «Nuevo»");
      }
      if (r.effect === "handoff") {
        const id = Math.max(...chats.map((c) => c.id)) + 1;
        setChats((cs) => [{ id, nombre: "Cliente de prueba", modo: "pide", msgs: [["cliente", text], ["bot", flow.asesor.text]], t: "Ahora" }, ...cs]);
        setOpenChat(id);
        say("Pidió hablar contigo: aparece en Conversaciones como «Pide asesor»");
      }
    }, 900);
  };
  const resetSim = () => { setSim({ msgs: [], node: null, data: {}, handoff: false }); setTyping(false); };
  const quick = sim.node === "welcome" ? ["1", "2", "3", "4"] : sim.node === "carta" ? products.filter((p) => p.on).map((_, i) => String(i + 1)) : sim.node === "detalle" ? ["2", "Menú"] : !sim.node ? ["Hola"] : ["Menú"];

  /* conversaciones */
  const chat = chats.find((c) => c.id === openChat);
  const setModo = (id, modo) => setChats((cs) => cs.map((c) => (c.id === id ? { ...c, modo } : c)));
  const sendReply = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setChats((cs) => cs.map((c) => (c.id === chat.id ? { ...c, modo: "asesor", msgs: [...c.msgs, ["yo", reply.trim()]] } : c)));
    setReply("");
    if (chat.modo !== "asesor") say("Tomaste el control: el bot deja de contestar en este chat");
  };

  /* leads */
  const lead = leads.find((l) => l.id === openLead);
  const patchLead = (id, p) => setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, ...p } : l)));
  const leadsVista = etapa === "todos" ? leads : leads.filter((l) => l.etapa === etapa);

  /* difusiones */
  const segmento = leads.filter((l) => (!seg.etapa || l.etapa === seg.etapa) && (!seg.interes || l.interes.toLowerCase().includes(seg.interes.toLowerCase())) && l.dias >= seg.dias && !bajas.includes(l.tel));

  const Sim = (
    <div className="flex h-[520px] w-full flex-col overflow-hidden rounded-[22px] border-[5px] border-[#18181b] bg-[#EFEAE2] shadow-xl dark:bg-[#0B141A] md:h-full">
      <div className="flex items-center gap-2.5 bg-[#075E54] px-3 py-2 text-white dark:bg-[#202C33]">
        <span className="grid size-8 place-items-center rounded-full bg-white/20 text-[11px] font-bold">AS</span>
        <span className="min-w-0 flex-1 text-[12.5px] leading-tight"><b className="block truncate">{BUSINESS}</b><span className="text-[11px] opacity-80">{typing ? "escribiendo…" : botOn ? "en línea" : "bot en pausa"}</span></span>
        <button type="button" onClick={resetSim} aria-label="Reiniciar el chat de prueba" title="Reiniciar chat" className="grid size-7 place-items-center rounded-full hover:bg-white/15"><RotateCcw size={14} /></button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto p-2.5" aria-live="polite" aria-label="Chat de prueba con el bot">
        {!sim.msgs.length && <p className="mx-auto mt-6 max-w-[220px] rounded-lg bg-[#FFF3C4] px-3 py-2 text-center text-[11.5px] text-[#54400a]">Escríbele como si fueras un cliente. Empieza con «Hola».</p>}
        {sim.msgs.map((m, i) => m.from === "sys"
          ? <p key={i} className="mx-auto rounded-md bg-white/80 px-2.5 py-1 text-center text-[11px] text-[#54656f] dark:bg-[#182229] dark:text-[#8696a0]">{m.text}</p>
          : <Bubble key={i} from={m.from}>{m.photo ? <span className="block"><span className="block overflow-hidden rounded-md"><ProductTile p={m.photo} size={180} /></span><span className="mt-1 block text-[11px] opacity-70">📷 Foto de {m.photo.nombre}</span></span> : <Rich text={m.text} />}</Bubble>)}
        {typing && <Bubble from="bot"><span className="inline-flex gap-1 py-1" aria-label="El bot está escribiendo">{[0, 1, 2].map((i) => <i key={i} className="size-1.5 animate-bounce rounded-full bg-[#8696a0]" style={{ animationDelay: `${i * 0.15}s` }} />)}</span></Bubble>}
      </div>
      <div className="flex gap-1.5 overflow-x-auto px-2 pb-1.5">
        {quick.map((q) => <button key={q} type="button" onClick={() => sendSim(q)} className="shrink-0 rounded-full border border-[#075E54]/30 bg-white px-3 py-1 text-[12px] font-medium text-[#075E54] dark:bg-[#202C33] dark:text-[#53bdeb]">{q}</button>)}
      </div>
      <form className="flex gap-1.5 bg-[#F0F2F5] p-2 dark:bg-[#202C33]" onSubmit={(e) => { e.preventDefault(); sendSim(draft); }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Escribe un mensaje" aria-label="Mensaje para el bot" className="h-9 min-w-0 flex-1 rounded-full bg-white px-3.5 text-[13px] text-[#111b21] outline-none dark:bg-[#2A3942] dark:text-[#e9edef]" />
        <button type="submit" aria-label="Enviar al bot" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#00A884] text-white"><Send size={15} /></button>
      </form>
    </div>
  );

  return (
    <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px] border border-line bg-frame shadow-[var(--shadow)]">
      {/* Marco de ventana, igual al de las demos de Orbix, Revvo y SyncDealer */}
      <div className="flex h-9 items-center gap-1.5 px-4">
        <span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" />
        <span className="ml-auto rounded-full bg-[#F59E0B]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309] dark:text-[#FBBF24]">{DEMO.badge}</span>
      </div>
      <div className="flex h-[760px] flex-col bg-[var(--app-bg)] text-[var(--app-ink)] md:h-[680px] md:flex-row">
        <aside className="flex shrink-0 flex-col border-b border-[var(--app-line)] bg-[var(--app-paper)] md:w-[200px] md:border-b-0 md:border-r">
          <div className="hidden h-14 items-center gap-2 border-b border-[var(--app-line)] px-4 md:flex">
            {/* eslint-disable-next-line @next/next/no-img-element -- ícono pequeño de la app */}
            <img src="/marca/icon.png" alt="" width={28} height={28} className="size-7" />
            <b className="text-[15px] tracking-tight">Emissary</b>
          </div>
          <nav aria-label="Módulos de Emissary" className="flex gap-1 overflow-x-auto p-2 md:flex-col md:p-3">
            {NAV.map((v) => {
              const Icon = v.icon;
              const on = view === v.id;
              return (
                <button key={v.id} type="button" onClick={() => setView(v.id)} aria-pressed={on}
                  className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${on ? "bg-[#7C3AED]/12 text-[#6D28D9] dark:text-[#C4B5FD]" : "text-[var(--app-greige)] hover:bg-[var(--app-muted)]"}`}>
                  <Icon size={15} aria-hidden="true" /> {v.label}
                  {v.id === "inbox" && piden > 0 && <span className="ml-auto rounded-full bg-[#F59E0B] px-1.5 text-[10px] leading-4 text-white">{piden}</span>}
                  {v.id === "leads" && nuevos > 0 && <span className="ml-auto rounded-full bg-[#7C3AED] px-1.5 text-[10px] leading-4 text-white">{nuevos}</span>}
                </button>
              );
            })}
          </nav>
          <div className="mt-auto hidden items-center gap-2.5 border-t border-[var(--app-line)] p-4 md:flex">
            <span className="grid size-8 place-items-center rounded-full bg-[#7C3AED]/15 text-[11px] font-bold text-[#6D28D9] dark:text-[#C4B5FD]">S</span>
            <span className="text-[12px] leading-tight">Sofi<span className="block text-[var(--app-greige)]">Administrador</span></span>
          </div>
        </aside>

        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 border-b border-[var(--app-line)] bg-[var(--app-paper)] px-4 py-2.5">
            <span className="min-w-0"><b className="block truncate text-[13px] font-semibold">{BUSINESS}</b><span className="hidden text-[11px] text-[var(--app-greige)] sm:block">Postres y tortas por encargo</span></span>
            <span className={`ml-auto flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${botOn ? "bg-[#15803D]/10 text-[#15803D]" : "bg-[var(--app-muted)] text-[var(--app-greige)]"}`}><span className={`size-1.5 rounded-full ${botOn ? "bg-[#22c55e]" : "bg-[var(--app-greige)]"}`} />WhatsApp conectado</span>
            <button type="button" role="switch" aria-checked={botOn} onClick={() => { setBotOn(!botOn); say(botOn ? "Bot en pausa: nadie responde automáticamente" : "Bot activo: vuelve a responder"); }}
              className="flex items-center gap-2 text-[12px] font-medium">
              <span className="hidden sm:inline">Bot</span>
              <span className={`relative h-5 w-9 rounded-full transition-colors ${botOn ? "bg-[#7C3AED]" : "bg-[var(--app-line)]"}`}><span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${botOn ? "left-[18px]" : "left-0.5"}`} /></span>
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">
            {view === "dashboard" && (
              <>
                <Title t="Resumen de tu atención" s="Hola, Sofi. Esto pasó en tu WhatsApp esta semana." />
                <div className="grid gap-3 sm:grid-cols-3">
                  {[["Conversaciones abiertas", chats.length, "inbox"], ["Leads nuevos", nuevos, "leads"], ["Piden hablar contigo", piden, "inbox"]].map(([t, v, go]) => (
                    <button key={t} type="button" onClick={() => setView(go)} className="rounded-xl border border-[var(--app-line)] bg-[var(--app-paper)] p-4 text-left hover:ring-1 hover:ring-[#7C3AED]/40">
                      <p className="text-[12px] font-medium text-[var(--app-greige)]">{t}</p><p className="mt-2 text-[24px] font-bold tracking-tight">{v}</p>
                    </button>
                  ))}
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
                  <Card className="p-4">
                    <Label>Mensajes de los últimos 7 días</Label>
                    <div className="flex h-[120px] items-end gap-2" role="img" aria-label={WEEK.map(([d, v]) => `${d} ${v}`).join(", ")}>
                      {WEEK.map(([d, v], i) => (
                        <span key={i} className="flex flex-1 flex-col items-center gap-1.5">
                          <span className="w-full rounded-t-md bg-gradient-to-t from-[#7C3AED] to-[#22D3EE]" style={{ height: `${(v / 35) * 96}px` }} />
                          <span className="text-[10.5px] text-[var(--app-greige)]">{d}</span>
                        </span>
                      ))}
                    </div>
                  </Card>
                  <Card className="p-4">
                    <Label>Embudo de leads</Label>
                    <ul className="flex flex-col gap-2">
                      {Object.keys(STAGES).map((k) => {
                        const c = leads.filter((l) => l.etapa === k).length;
                        return (
                          <li key={k} className="flex items-center gap-2 text-[12px]">
                            <span className="w-[78px] shrink-0 text-[var(--app-greige)]">{STAGES[k].label}</span>
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--app-muted)]"><span className="block h-full rounded-full" style={{ width: `${(c / leads.length) * 100}%`, background: STAGES[k].bar }} /></span>
                            <b className="w-4 text-right">{c}</b>
                          </li>
                        );
                      })}
                    </ul>
                  </Card>
                </div>
                <Card className="mt-4 flex flex-wrap items-center gap-3 p-4">
                  <span className="grid size-10 place-items-center rounded-full bg-[#7C3AED]/12 text-[#6D28D9] dark:text-[#C4B5FD]"><MessageSquare size={18} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1 text-[13px]"><b className="block">Escríbele a tu bot</b><span className="text-[var(--app-greige)]">Pide una torta en el simulador y mírala llegar a Leads.</span></span>
                  <Btn tone="violet" onClick={() => setView("mensajes")}>Abrir el simulador</Btn>
                </Card>
              </>
            )}

            {view === "mensajes" && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_290px]">
                <div className="min-w-0">
                  <Title t="Mensajes" s="Así responde tu bot: pregunta y respuesta, sin IA. Toca un bloque para editarlo.">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${vacio ? "bg-[#ffe4e6] text-[#9f1239]" : "bg-[#dcfce7] text-[#166534]"}`}>{vacio ? `Falta texto en «${vacio[1].label}»` : <><Check size={12} /> Todo en orden</>}</span>
                    <Btn tone="violet" disabled={!dirty || !!vacio} onClick={() => { setSaved(flow); say("Flujo guardado: el bot ya responde con estos textos"); }}>{dirty ? "Guardar cambios" : "Guardado"}</Btn>
                  </Title>
                  {/* el flujo, en bloques conectados */}
                  <button type="button" onClick={() => setSel("welcome")} aria-pressed={sel === "welcome"} className={`w-full rounded-xl border p-3 text-left ${sel === "welcome" ? "border-[#7C3AED] bg-[#7C3AED]/[0.06]" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6D28D9] dark:text-[#C4B5FD]">Inicio · {flow.welcome.label}</p>
                    <p className="mt-1 line-clamp-2 text-[12.5px]"><Rich text={flow.welcome.text} /></p>
                  </button>
                  <div className="ml-5 h-3 w-px bg-[var(--app-line)]" aria-hidden="true" />
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {TARGETS.map((tg, i) => {
                      const chain = tg === "pedido" ? ["pedido", "fecha", "nombre", "despedida"] : tg === "carta" ? [] : [tg];
                      return (
                        <li key={tg} className="rounded-xl border border-dashed border-[var(--app-line)] p-2">
                          <p className="px-1 text-[11px] text-[var(--app-greige)]"><b className="text-[var(--app-ink)]">Opción {i + 1}</b> · {flow.welcome.options[i] || "(sin texto)"} → {LABEL[tg]}</p>
                          {tg === "carta" && <p className="mt-1.5 rounded-lg bg-[var(--app-muted)] px-2.5 py-2 text-[12px] text-[var(--app-gink)]">Se arma sola con los productos disponibles del <button type="button" onClick={() => setView("catalogo")} className="font-medium text-[#6D28D9] underline dark:text-[#C4B5FD]">catálogo</button>, y el bot envía la foto del que elijan.</p>}
                          <div className="mt-1.5 flex flex-col gap-1">
                            {chain.map((id, j) => (
                              <button key={id} type="button" onClick={() => setSel(id)} aria-pressed={sel === id} className={`rounded-lg border px-2.5 py-1.5 text-left text-[12px] ${sel === id ? "border-[#7C3AED] bg-[#7C3AED]/[0.06]" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                                <span className="text-[10.5px] text-[var(--app-greige)]">{j > 0 && "↓ "}{flow[id].label}</span>
                                <span className="block truncate">{flow[id].text || <i className="text-[#be123c]">Vacío</i>}</span>
                              </button>
                            ))}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  {/* editor del bloque seleccionado */}
                  <Card className="mt-3 p-3">
                    <p className="text-[12px] font-semibold">Editar «{flow[sel].label}»</p>
                    <textarea value={flow[sel].text} onChange={(e) => setFlow((f) => ({ ...f, [sel]: { ...f[sel], text: e.target.value } }))} rows={3} aria-label={`Texto del bloque ${flow[sel].label}`} className="mt-2 w-full resize-none rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] p-2.5 text-[12.5px] outline-none focus:border-[#7C3AED]" />
                    {sel === "welcome" && (
                      <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                        {flow.welcome.options.map((o, i) => (
                          <label key={i} className="flex items-center gap-2 text-[11.5px] text-[var(--app-greige)]">{i + 1}.
                            <input value={o} onChange={(e) => setFlow((f) => ({ ...f, welcome: { ...f.welcome, options: f.welcome.options.map((x, j) => (j === i ? e.target.value : x)) } }))} aria-label={`Opción ${i + 1} del menú`} className="h-8 min-w-0 flex-1 rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12.5px] text-[var(--app-ink)] outline-none focus:border-[#7C3AED]" />
                          </label>
                        ))}
                      </div>
                    )}
                    <p className="mt-2 text-[11px] text-[var(--app-greige)]">{sel === "despedida" ? "{{nombre}} se cambia por el nombre del cliente. " : ""}El simulador usa estos textos al instante. Usa *asteriscos* para negrita.</p>
                  </Card>
                </div>
                <div className="order-first lg:order-none lg:sticky lg:top-0 lg:h-[600px]">{Sim}</div>
              </div>
            )}

            {view === "inbox" && (
              <div className="grid h-full grid-cols-1 gap-3 lg:grid-cols-[250px_1fr]">
                <div className="min-w-0">
                  <Title t="Conversaciones" />
                  <ul className="flex flex-col gap-2">
                    {chats.map((c) => (
                      <li key={c.id}>
                        <button type="button" onClick={() => setOpenChat(c.id)} aria-pressed={openChat === c.id} className={`flex w-full items-center gap-2.5 rounded-xl border p-2.5 text-left ${openChat === c.id ? "border-[#7C3AED] bg-[#7C3AED]/[0.06]" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--app-muted)] text-[11px] font-semibold">{initials(c.nombre)}</span>
                          <span className="min-w-0 flex-1"><b className="block truncate text-[13px] font-semibold">{c.nombre}</b><span className="block truncate text-[11.5px] text-[var(--app-greige)]">{c.msgs.at(-1)[1]}</span></span>
                          <span className="flex flex-col items-end gap-1"><span className="text-[10.5px] text-[var(--app-greige)]">{c.t}</span><Modo m={c.modo} /></span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                {chat && (
                  <Card className="flex min-h-[420px] flex-col overflow-hidden">
                    <div className="flex flex-wrap items-center gap-2 border-b border-[var(--app-line)] p-3">
                      <b className="mr-auto text-[14px]">{chat.nombre}</b>
                      <Modo m={chat.modo} />
                      {chat.modo === "asesor"
                        ? <Btn tone="ghost" onClick={() => { setModo(chat.id, "bot"); say("El bot vuelve a atender este chat"); }}><RotateCcw size={13} /> Devolver al bot</Btn>
                        : <Btn tone="violet" onClick={() => { setModo(chat.id, "asesor"); say("Tomaste el control: el bot deja de contestar en este chat"); }}><Hand size={13} /> Tomar control</Btn>}
                    </div>
                    <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto bg-[#EFEAE2] p-3 dark:bg-[#0B141A]">
                      {chat.msgs.map(([from, t], i) => <Bubble key={i} from={from}><Rich text={t} /></Bubble>)}
                    </div>
                    <form onSubmit={sendReply} className="flex gap-2 border-t border-[var(--app-line)] p-2.5">
                      <input value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Escribe un mensaje…" aria-label="Escribir mensaje" className="h-9 min-w-0 flex-1 rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-3 text-[13px] outline-none focus:border-[#7C3AED]" />
                      <Btn type="submit" tone="violet" label="Enviar mensaje"><Send size={14} /></Btn>
                    </form>
                    <p className="px-3 pb-2.5 text-[11px] text-[var(--app-greige)]">Si respondes desde aquí, tomas el control y el bot deja de contestar.</p>
                  </Card>
                )}
              </div>
            )}

            {view === "catalogo" && (
              <>
                <Title t="Catálogo de productos" s="El bot lo muestra en la carta y envía la foto con el detalle.">
                  <Btn tone="ghost" onClick={() => say("En Emissary eliges el Excel, ves una vista previa y confirmas")}><FileSpreadsheet size={14} /> Importar desde Excel</Btn>
                  <Btn tone="violet" disabled={products.some((p) => p.id === 5)} onClick={() => { setProducts((ps) => [...ps, NEW_PRODUCT]); say("Producto agregado: ya sale en la carta del bot"); }}><Plus size={14} /> {products.some((p) => p.id === 5) ? "Agregado" : "Nuevo producto"}</Btn>
                </Title>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {products.map((p) => (
                    <li key={p.id}>
                      <Card className={`flex gap-3 p-3 ${p.on ? "" : "opacity-60"}`}>
                        <ProductTile p={p} size={64} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[14px] font-semibold leading-tight">{p.nombre}</p>
                            <button type="button" role="switch" aria-checked={p.on} aria-label={`${p.nombre} disponible`} onClick={() => { setProducts((ps) => ps.map((x) => (x.id === p.id ? { ...x, on: !x.on } : x))); say(p.on ? "Agotado: ya no sale en la carta" : "Disponible: vuelve a la carta"); }}
                              className={`relative h-5 w-9 shrink-0 rounded-full ${p.on ? "bg-[#7C3AED]" : "bg-[var(--app-line)]"}`}><span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${p.on ? "left-[18px]" : "left-0.5"}`} /></button>
                          </div>
                          <ul className="mt-1.5 text-[12px] text-[var(--app-gink)]">
                            {p.versiones.map(([v, c]) => <li key={v} className="flex justify-between gap-2"><span>{v}</span><b className="tabular-nums">{cop(c)}</b></li>)}
                          </ul>
                          <p className="mt-2 flex flex-wrap gap-1.5">
                            {p.promo && <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[10.5px] font-medium text-[#92400e]">🎁 {p.promo}</span>}
                            <span className="rounded-full bg-[var(--app-muted)] px-2 py-0.5 text-[10.5px] text-[var(--app-greige)]">{p.on ? "Con foto · en la carta" : "Agotado"}</span>
                          </p>
                        </div>
                      </Card>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {view === "leads" && (
              <>
                <Title t="Leads" s="Cada pedido del bot queda aquí con lo que pidió y para cuándo.">
                  <Btn tone="ghost" onClick={() => say("En Emissary esto guarda un archivo que abre Excel")}><Download size={14} /> Exportar a Excel</Btn>
                </Title>
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {["todos", ...Object.keys(STAGES)].map((k) => (
                    <button key={k} type="button" onClick={() => setEtapa(k)} aria-pressed={etapa === k} className={`rounded-full border px-3 py-1 text-[12px] ${etapa === k ? "border-[#7C3AED] bg-[#7C3AED]/10 text-[#6D28D9] dark:text-[#C4B5FD]" : "border-[var(--app-line)] text-[var(--app-greige)]"}`}>
                      {k === "todos" ? "Todos" : STAGES[k].label} <b>{k === "todos" ? leads.length : leads.filter((l) => l.etapa === k).length}</b>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                  <ul className="flex flex-col gap-2">
                    {leadsVista.map((l) => (
                      <li key={l.id}>
                        <button type="button" onClick={() => setOpenLead(l.id)} aria-pressed={openLead === l.id} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${openLead === l.id ? "border-[#7C3AED] bg-[#7C3AED]/[0.06]" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--app-muted)] text-[11px] font-semibold">{initials(l.nombre)}</span>
                          <span className="min-w-0 flex-1"><b className="block truncate text-[13px] font-semibold">{l.nombre}</b><span className="block truncate text-[11.5px] text-[var(--app-greige)]">{l.interes} · {l.fecha}</span></span>
                          <Stage k={l.etapa} />
                        </button>
                      </li>
                    ))}
                    {!leadsVista.length && <p className="py-10 text-center text-[13px] text-[var(--app-greige)]">No tienes prospectos en esta etapa.</p>}
                  </ul>
                  {lead && (
                    <Card className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div><p className="text-[15px] font-semibold">{lead.nombre}</p><p className="text-[12px] text-[var(--app-greige)]">{lead.tel}</p></div>
                        <Stage k={lead.etapa} />
                      </div>
                      <dl className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
                        {[["Interés principal", lead.interes], ["Para cuándo", lead.fecha], ["Último contacto", lead.dias ? `Hace ${lead.dias} días` : "Hoy"], ["Origen", "WhatsApp"]].map(([k, v]) => <div key={k} className="rounded-lg bg-[var(--app-muted)] p-2"><dt className="text-[var(--app-greige)]">{k}</dt><dd className="font-medium">{v}</dd></div>)}
                      </dl>
                      <label className="mt-3 block text-[11px] text-[var(--app-greige)]">Etapa
                        <select value={lead.etapa} onChange={(e) => { patchLead(lead.id, { etapa: e.target.value }); say(`Movido a «${STAGES[e.target.value].label}»`); }} aria-label={`Etapa de ${lead.nombre}`} className="mt-1 h-8 w-full rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12px] text-[var(--app-ink)]">
                          {Object.entries(STAGES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                        </select>
                      </label>
                      <p className="mt-3 text-[11px] font-semibold text-[var(--app-greige)]">Notas</p>
                      <ul className="mt-1 flex flex-col gap-1 text-[12px]">{lead.notas.map((n, i) => <li key={i} className="rounded-md bg-[var(--app-muted)] px-2 py-1">{n}</li>)}</ul>
                      <form className="mt-1.5 flex gap-1.5" onSubmit={(e) => { e.preventDefault(); if (!nota.trim()) return; patchLead(lead.id, { notas: [...lead.notas, nota.trim()] }); setNota(""); }}>
                        <input value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Agregar una nota" aria-label="Agregar una nota" className="h-8 min-w-0 flex-1 rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12px] outline-none focus:border-[#7C3AED]" />
                        <Btn type="submit" tone="ghost">Agregar</Btn>
                      </form>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Btn tone="ghost" onClick={() => say("Teléfono copiado")}>Copiar teléfono</Btn>
                        <Btn tone="ghost" onClick={() => say("El bot empezará de cero la próxima vez que te escriba")}><RotateCcw size={13} /> Reiniciar bot</Btn>
                      </div>
                    </Card>
                  )}
                </div>
              </>
            )}

            {view === "difusiones" && (
              <>
                <Title t="Difusiones" s="Arma la lista aquí y envíala tú desde WhatsApp Business en tu celular." />
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.1fr_1fr]">
                  <Card className="p-4">
                    <Label>Nuevo segmento</Label>
                    <div className="grid gap-2 sm:grid-cols-3">
                      <label className="text-[11px] text-[var(--app-greige)]">Etapa del lead
                        <select value={seg.etapa} onChange={(e) => setSeg((s) => ({ ...s, etapa: e.target.value }))} className="mt-1 h-8 w-full rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12px] text-[var(--app-ink)]"><option value="">Todas</option>{Object.entries(STAGES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
                      </label>
                      <label className="text-[11px] text-[var(--app-greige)]">Interés contiene
                        <input value={seg.interes} onChange={(e) => setSeg((s) => ({ ...s, interes: e.target.value }))} placeholder="Ej. torta" className="mt-1 h-8 w-full rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12px] text-[var(--app-ink)] outline-none focus:border-[#7C3AED]" />
                      </label>
                      <label className="text-[11px] text-[var(--app-greige)]">Sin contacto hace
                        <select value={seg.dias} onChange={(e) => setSeg((s) => ({ ...s, dias: Number(e.target.value) }))} className="mt-1 h-8 w-full rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12px] text-[var(--app-ink)]">{[[0, "Cualquier fecha"], [7, "7 días o más"], [15, "15 días o más"], [30, "30 días o más"]].map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
                      </label>
                    </div>
                    <p className="mt-4 text-[12px] text-[var(--app-greige)]">Contactos listos</p>
                    <p className="text-[26px] font-bold">{segmento.length}</p>
                    <p className="truncate text-[12px] text-[var(--app-greige)]">{segmento.map((l) => l.nombre).join(", ") || "Nadie cumple estos filtros."}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Btn tone="ghost" disabled={!segmento.length} onClick={() => say(`Se descargaría un .vcf con ${segmento.length} contactos para importarlos al celular`)}><Download size={14} /> Exportar contactos (.vcf)</Btn>
                      <Btn tone="violet" disabled={!segmento.length} onClick={() => {
                        const seguido = registradas.some((r) => r.cuando === "Hoy");
                        setRegistradas((rs) => [{ id: rs.length + 1, nota: seg.interes ? `Interesados en «${seg.interes}»` : "Difusión general", n: segmento.length, cuando: "Hoy" }, ...rs]);
                        say(seguido ? "Registrada. Vas muy seguido: espera unos días antes de la próxima" : "Difusión registrada");
                      }}><Check size={14} /> Ya envié esta difusión: registrarla</Btn>
                    </div>
                  </Card>
                  <div className="flex flex-col gap-3">
                    <Card className="p-4">
                      <Label>Difusiones registradas</Label>
                      <ul className="flex flex-col gap-1.5 text-[12.5px]">{registradas.map((r) => <li key={r.id} className="flex justify-between gap-2"><span className="truncate">{r.nota}</span><span className="shrink-0 text-[var(--app-greige)]">{r.n} · {r.cuando}</span></li>)}</ul>
                    </Card>
                    <Card className="p-4">
                      <Label>Bajas</Label>
                      <p className="text-[12px] text-[var(--app-greige)]">Quien escribe «BAJA» queda aquí solo y no entra a ningún segmento.</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">{bajas.map((b) => <li key={b} className="inline-flex items-center gap-1 rounded-full bg-[var(--app-muted)] px-2.5 py-0.5 text-[11.5px]">{b}<button type="button" onClick={() => setBajas((bs) => bs.filter((x) => x !== b))} aria-label={`Quitar ${b} de las bajas`}><X size={12} /></button></li>)}</ul>
                    </Card>
                    <p className="rounded-xl bg-[#7C3AED]/[0.07] p-3 text-[12px] text-[var(--app-gink)]"><b>Para cuidar tu número:</b> solo a quien ya te conoce, una o dos veces por semana, máximo 256 contactos por lista y siempre con la opción de baja.</p>
                  </div>
                </div>
              </>
            )}
          </div>

          {toast && (
            <div role="status" className="pointer-events-none absolute left-1/2 top-14 z-30 max-w-[92%] -translate-x-1/2 rounded-full bg-[var(--app-ink)] px-4 py-2 text-center text-[13px] text-[var(--app-paper)] shadow-lg">
              {toast}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
