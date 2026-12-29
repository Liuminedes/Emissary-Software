import { Bell, Check, Hand, HardDrive, LayoutDashboard, MessageSquareText, Minus, Send, ShieldCheck, ShoppingBag, Users, Workflow } from "lucide-react";
import Reveal from "@/components/Reveal";
import { MotionRoot, SiteNav, WhatsAppFab } from "./client";
import Demo from "./Demo";
import DemoModal from "./DemoModal";
import { AUDIENCE, CARE, COMPARE, DEMO, FAQ, FEATURES, FINAL, HERO, HERO_CHAT, NAV, PAIN, STEPS } from "./content";
import { BODY, CARD, DemoButton, Eyebrow, Glow, H2, SECTION, SiteFooter, WRAP } from "./ui";

const ICONS = { Hand, HardDrive, LayoutDashboard, MessageSquareText, Send, ShoppingBag, Users, Workflow };
// *negrita* como en WhatsApp
const rich = (t) => t.split(/(\*[^*\n]+\*)/g).map((x, i) => (x.length > 2 && x.startsWith("*") && x.endsWith("*") ? <b key={i}>{x.slice(1, -1)}</b> : x));

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <SiteNav links={NAV.links} />
      <main>
        <section className="relative overflow-hidden bg-bg px-5 md:px-8 pt-32 md:pt-44 pb-20 md:pb-28">
          {/* cuadrícula suave + brillo violeta */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_50%_30%,black,transparent_70%)]" />
          <Glow className="top-[45%] h-[640px] w-[min(1200px,130vw)]" />
          <div className={`${WRAP} relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]`}>
            <Reveal className="text-center lg:text-left">
              <Eyebrow>{HERO.eyebrow}</Eyebrow>
              <h1 className="text-[clamp(36px,5vw,60px)] font-semibold leading-[1.03] tracking-[-0.035em] text-balance">{HERO.title}</h1>
              <p className={`${BODY} mx-auto mt-6 max-w-[580px] text-muted lg:mx-0`}>{HERO.subtitle}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
                <DemoButton>{HERO.primary}</DemoButton>
                <DemoButton href="#demo" ghost>{HERO.secondary}</DemoButton>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="relative mx-auto w-full max-w-[400px]">
              {/* chat de ejemplo con el mismo flujo de la demo + aviso de contacto nuevo */}
              <div className="overflow-hidden rounded-[30px] border-[6px] border-[#18181b] bg-[#EFEAE2] shadow-[0_40px_100px_-40px_rgba(91,33,182,0.55)] dark:bg-[#0B141A]">
                <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white dark:bg-[#202C33]">
                  <span className="grid size-9 place-items-center rounded-full bg-white/20 text-[12px] font-bold" aria-hidden="true">AS</span>
                  <span className="min-w-0 flex-1 text-[14px] leading-tight"><b className="block">{HERO_CHAT.business}</b><span className="text-[12px] opacity-80">{HERO_CHAT.status}</span></span>
                  <span className="rounded-full bg-[#F59E0B] px-2 py-0.5 text-[10.5px] font-semibold text-[#451a03]">{HERO_CHAT.tag}</span>
                </div>
                <div className="flex flex-col gap-2 p-3.5">
                  {HERO_CHAT.messages.map((m, i) => (
                    <div key={i} className={`flex ${m.from === "cliente" ? "justify-end" : "justify-start"}`}>
                      <p className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 text-[13.5px] leading-[1.4] text-[#111b21] shadow-sm dark:text-[#e9edef] ${m.from === "cliente" ? "rounded-tr-none bg-[#D9FDD3] dark:bg-[#005C4B]" : "rounded-tl-none bg-white dark:bg-[#202C33]"}`}>{rich(m.text)}</p>
                    </div>
                  ))}
                  <div className="flex justify-start"><span className="inline-flex gap-1 rounded-xl rounded-tl-none bg-white px-3 py-3 shadow-sm dark:bg-[#202C33]" aria-label="escribiendo">{[0, 1, 2].map((i) => <i key={i} className="size-1.5 rounded-full bg-[#8696a0]" />)}</span></div>
                </div>
              </div>
              <div className="mx-auto mt-3 flex w-[92%] items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-[var(--shadow)] lg:ml-[-56px] lg:w-[300px]">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#7C3AED]/15 text-[#6D28D9] dark:text-[#C4B5FD]"><Bell size={18} aria-hidden="true" /></span>
                <span className="min-w-0 text-[13px] leading-tight"><span className="block text-[11.5px] text-muted">{HERO_CHAT.lead.when}</span><b className="font-semibold">{HERO_CHAT.lead.who}</b> · {HERO_CHAT.lead.what}</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={`${SECTION} bg-bg-alt`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{PAIN.eyebrow}</Eyebrow>
              <h2 className={H2}>{PAIN.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PAIN.items.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06} className={`${CARD} p-6`}>
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-muted">{p.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${SECTION} bg-bg`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{STEPS.eyebrow}</Eyebrow>
              <h2 className={H2}>{STEPS.title}</h2>
            </Reveal>
            <ol className="relative mt-14 grid gap-4 md:grid-cols-4">
              <span aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-[#22D3EE] via-[#7C3AED] to-[#A855F7] md:block" />
              {STEPS.items.map((st, i) => (
                <Reveal as="li" key={st.title} delay={i * 0.08} className="relative">
                  <span className="relative grid size-14 place-items-center rounded-full border border-line bg-surface text-[17px] font-semibold text-[#6D28D9] shadow-sm dark:text-[#C4B5FD]">{i + 1}</span>
                  <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.02em]">{st.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-muted">{st.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="demo" className={`${SECTION} bg-bg-alt scroll-mt-16`}>
          <div className={WRAP}>
            <Reveal className="mx-auto max-w-[760px] text-center">
              <Eyebrow>{DEMO.eyebrow}</Eyebrow>
              <h2 className={H2}>{DEMO.title}</h2>
              <p className={`${BODY} mt-5 text-muted`}>{DEMO.body}</p>
            </Reveal>
            <Reveal className="mt-12"><Demo /><p className="mt-3 text-center text-[13px] text-muted">{DEMO.note}</p></Reveal>
          </div>
        </section>

        <section id="funciones" className={`${SECTION} bg-bg scroll-mt-16`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{FEATURES.eyebrow}</Eyebrow>
              <h2 className={H2}>{FEATURES.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.items.map((f, i) => {
                const Icon = ICONS[f.icon];
                return (
                  <Reveal as="li" key={f.title} delay={(i % 4) * 0.06} className={`${CARD} p-6`}>
                    <span className="grid size-11 place-items-center rounded-[12px] bg-[#7C3AED]/12 text-[#6D28D9] dark:text-[#C4B5FD]"><Icon size={21} aria-hidden="true" /></span>
                    <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.02em]">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.5] text-muted">{f.body}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        <section className={`${SECTION} bg-bg-alt`}>
          <div className={`${WRAP} max-w-[980px]`}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{COMPARE.eyebrow}</Eyebrow>
              <h2 className={H2}>{COMPARE.title}</h2>
            </Reveal>
            <Reveal className={`${CARD} mt-12 overflow-hidden`}>
              <table className="hidden w-full text-left text-[15px] md:table">
                <thead>
                  <tr className="border-b border-line text-[13px] text-muted">
                    {COMPARE.head.map((h, i) => <th key={i} scope="col" className={`px-5 py-4 font-medium ${i === 2 ? "text-fg" : ""}`}>{i === 0 ? <span className="sr-only md:not-sr-only">Proceso</span> : h}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {COMPARE.rows.map(([k, a, b]) => (
                    <tr key={k} className="align-top">
                      <th scope="row" className="px-5 py-4 font-medium">{k}</th>
                      <td className="px-5 py-4 text-muted"><span className="inline-flex gap-2"><Minus size={16} className="mt-0.5 shrink-0 text-fg/30" aria-hidden="true" />{a}</span></td>
                      <td className="bg-[#7C3AED]/[0.06] px-5 py-4 font-medium"><span className="inline-flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#6D28D9] dark:text-[#C4B5FD]" aria-hidden="true" />{b}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* En celular: una tarjeta por proceso */}
              <ul className="divide-y divide-line md:hidden">
                {COMPARE.rows.map(([k, a, b]) => (
                  <li key={k} className="p-5">
                    <p className="text-[15px] font-semibold">{k}</p>
                    <p className="mt-2 flex gap-2 text-[14px] text-muted"><Minus size={16} className="mt-0.5 shrink-0 text-fg/30" aria-hidden="true" /><span><span className="sr-only">{COMPARE.head[1]}: </span>{a}</span></p>
                    <p className="mt-1.5 flex gap-2 text-[14px] font-medium"><Check size={16} className="mt-0.5 shrink-0 text-[#6D28D9] dark:text-[#C4B5FD]" aria-hidden="true" /><span><span className="sr-only">{COMPARE.head[2]}: </span>{b}</span></p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="cuidado" className={`${SECTION} bg-bg scroll-mt-16`}>
          <div className={`${WRAP} grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start`}>
            <Reveal>
              <span className="grid size-12 place-items-center rounded-[14px] bg-[#7C3AED]/12 text-[#6D28D9] dark:text-[#C4B5FD]"><ShieldCheck size={24} aria-hidden="true" /></span>
              <div className="mt-6"><Eyebrow>{CARE.eyebrow}</Eyebrow></div>
              <h2 className={H2}>{CARE.title}</h2>
              <p className={`${BODY} mt-5 text-muted`}>{CARE.body}</p>
            </Reveal>
            <Reveal delay={0.08} className={`${CARD} p-7 md:p-9`}>
              <ul className="grid gap-3.5 sm:grid-cols-2">
                {CARE.items.map((x) => (
                  <li key={x} className="flex gap-2.5 text-[15px] leading-[1.45] text-muted">
                    <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#6D28D9] dark:text-[#C4B5FD]" /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="para-quien" className={`${SECTION} bg-bg-alt scroll-mt-16`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{AUDIENCE.eyebrow}</Eyebrow>
              <h2 className={H2}>{AUDIENCE.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-4 md:grid-cols-3">
              {AUDIENCE.items.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 0.08} className={`${CARD} p-7`}>
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{a.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.5] text-muted">{a.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className={`${SECTION} bg-bg scroll-mt-16`}>
          <div className={`${WRAP} max-w-[820px]`}>
            <Reveal>
              <Eyebrow>{FAQ.eyebrow}</Eyebrow>
              <h2 className={H2}>{FAQ.title}</h2>
            </Reveal>
            <div className="mt-12 divide-y divide-line border-y border-line">
              {FAQ.items.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium">
                    {f.q}
                    <span className="text-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-[16px] leading-[1.55] text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`${SECTION} relative overflow-hidden bg-bg-alt text-center`}>
          <Glow className="top-1/2 h-[520px] w-[min(900px,120vw)] -translate-y-1/2" />
          <Reveal className={`${WRAP} relative max-w-[760px]`}>
            <h2 className={H2}>{FINAL.title}</h2>
            <p className={`${BODY} mx-auto mt-5 max-w-[560px] text-muted`}>{FINAL.body}</p>
            <DemoButton className="mt-9">{HERO.primary}</DemoButton>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <DemoModal />
    </MotionRoot>
  );
}
