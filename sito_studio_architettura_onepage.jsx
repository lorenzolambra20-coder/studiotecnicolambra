import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  DraftingCompass,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const studioInfo = {
  name: "LAMBRA STUDIO DI ARCHITETTURA",
  city: "Mede (PV)",
  address: "Corso Cavour 9, Mede (PV)",
  email: "architetto.lorenzolambra@gmail.com",
  phone: "+39 334 136 8010",
  phoneHref: "+393341368010",
  vat: "P.IVA 02950300182",
  team: "Arch. Lorenzo Lambra · Geom. Alessio Lambra",
  architectOrder: "Arch. Lorenzo Lambra · Iscritto all'Ordine degli Architetti Pianificatori e Paesaggisti della Provincia di Pavia al n. 1326",
  surveyorOrder: "Geom. Alessio Lambra · Iscritto al Collegio Geometri e Geometri Laureati della Provincia di Pavia al n. 3072",
};

const services = [
  {
    title: "Nuove costruzioni",
    text: "Progetti architettonici completi, dallo studio preliminare alla definizione tecnica degli spazi.",
  },
  {
    title: "Ristrutturazioni",
    text: "Trasformazione di immobili esistenti con attenzione a distribuzione, luce, materiali e funzionalità.",
  },
  {
    title: "Riqualificazione energetica",
    text: "Interventi orientati al miglioramento delle prestazioni, del comfort e dell’efficienza dell’edificio.",
  },
  {
    title: "Progettazione di interni ed esterni",
    text: "Progettazione di ambienti, finiture, arredi e spazi esterni con identità chiara e contemporanea.",
  },
  {
    title: "Pratiche catastali",
    text: "Gestione tecnica e documentale per aggiornamenti, variazioni e pratiche connesse agli immobili.",
  },
  {
    title: "Perizie",
    text: "Valutazioni tecniche, analisi dello stato dei luoghi e supporto professionale per decisioni consapevoli.",
  },
];

const process = [
  ["01", "Ascolto", "Ogni progetto parte da una domanda precisa: come deve funzionare davvero quello spazio per chi lo vivrà?"],
  ["02", "Strategia", "Trasformiamo vincoli, budget e desideri in una direzione progettuale chiara, concreta e misurabile."],
  ["03", "Disegno", "Lo spazio prende forma attraverso proporzioni, materiali, luce, dettagli tecnici e soluzioni su misura."],
  ["04", "Cantiere", "Il progetto viene accompagnato nella fase realizzativa, mantenendo coerenza tra idea, tecnica e risultato."],
];

const projects = [
  {
    tag: "Residenziale",
    title: "Ristrutturazione abitazione privata",
    meta: "Mede / Pavia",
  },
  {
    tag: "Interior",
    title: "Spazi interni su misura",
    meta: "Concept / Materiali / Luce",
  },
  {
    tag: "Energia",
    title: "Riqualificazione dell’esistente",
    meta: "Comfort / Efficienza / Valore",
  },
];

export default function ArchitectureStudioWebsite() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f3f0ea] text-[#151515] selection:bg-[#151515] selection:text-white">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/10 bg-[#f3f0ea]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#151515] text-xs font-semibold text-white">LS</span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.26em] md:block">{studioInfo.name}</span>
          </a>
          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-black/60 md:flex">
            <a href="#profilo" className="transition hover:text-black">Studio</a>
            <a href="#servizi" className="transition hover:text-black">Servizi</a>
            <a href="#metodo" className="transition hover:text-black">Metodo</a>
            <a href="#contatti" className="transition hover:text-black">Contatti</a>
          </nav>
          <a href="#contatti" className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition hover:bg-[#151515] hover:text-white">
            Contatto <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section id="home" className="relative min-h-screen px-5 pt-28 md:px-8 md:pt-36">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-0 top-0 h-[34rem] w-[34rem] rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[36rem] w-[36rem] rounded-full bg-[#d7d0c5] blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-[1500px] gap-10 md:grid-cols-[1.12fr_0.88fr] md:items-end">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="pb-10 md:pb-20">
            <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-black/60">
              <Sparkles className="h-4 w-4" /> Architettura contemporanea a Mede, Pavia
            </p>
            <h1 className="max-w-6xl text-[clamp(4rem,13vw,13rem)] font-black uppercase leading-[0.78] tracking-[-0.1em]">
              Spazio, luce, materia.
            </h1>
            <div className="mt-8 grid gap-8 border-t border-black/15 pt-8 md:grid-cols-[0.8fr_1.2fr]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-black/50">
                {studioInfo.city}<br />{studioInfo.team}<br />Architettura / Progettazione / Consulenza tecnica
              </p>
              <div>
                <p className="max-w-3xl text-2xl leading-tight tracking-[-0.03em] md:text-4xl">
                  Progettiamo spazi che non cercano solo di apparire: devono funzionare, durare e lasciare un segno nella vita di ogni giorno.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#contatti" className="inline-flex items-center justify-center rounded-full bg-[#151515] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:scale-[1.02]">
                    Inizia un progetto <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
                  <a href="#servizi" className="inline-flex items-center justify-center rounded-full border border-black/15 px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] transition hover:bg-white">
                    Scopri i servizi
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.1 }} className="relative pb-10 md:pb-20">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#151515] p-4 shadow-2xl shadow-black/20">
              <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:42px_42px]" />
              <div className="relative grid h-full grid-cols-6 grid-rows-6 gap-3">
                <div className="col-span-2 row-span-3 rounded-3xl bg-[#f3f0ea]" />
                <div className="col-span-4 row-span-2 rounded-3xl border border-white/20" />
                <div className="col-span-2 row-span-4 rounded-3xl bg-white/10" />
                <div className="col-span-2 row-span-2 rounded-3xl bg-[#d7d0c5]" />
                <div className="col-span-4 row-span-2 rounded-3xl bg-white" />
                <div className="col-span-6 row-span-1 flex items-center justify-between rounded-3xl border border-white/20 px-5 text-white">
                  <span className="text-xs uppercase tracking-[0.25em]">Tavola di progetto</span>
                  <DraftingCompass className="h-5 w-5" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#151515] py-5 text-white">
        <div className="flex animate-[marquee_24s_linear_infinite] whitespace-nowrap text-sm font-semibold uppercase tracking-[0.3em] text-white/70">
          <span className="mx-8">Progettazione architettonica</span>
          <span className="mx-8">Ristrutturazione</span>
          <span className="mx-8">Riqualificazione energetica</span>
          <span className="mx-8">Progettazione di interni ed esterni</span>
          <span className="mx-8">Pratiche catastali</span>
          <span className="mx-8">Perizie tecniche</span>
          <span className="mx-8">Progettazione architettonica</span>
          <span className="mx-8">Ristrutturazione</span>
          <span className="mx-8">Riqualificazione energetica</span>
        </div>
      </section>

      <section id="profilo" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div className="sticky top-28 h-fit">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">Studio</p>
            <h2 className="mt-5 max-w-xl text-5xl font-black uppercase leading-[0.92] tracking-[-0.07em] md:text-8xl">
              Less noise. More architecture.
            </h2>
          </div>
          <div className="space-y-10">
            <p className="text-3xl leading-tight tracking-[-0.04em] md:text-5xl">
              {studioInfo.name} è uno studio con sede a {studioInfo.city}, in {studioInfo.address}, formato da due figure complementari: Architetto Lorenzo Lambra e Geometra Alessio Lambra. Una struttura agile, concreta e orientata a progetti chiari, funzionali e costruiti con attenzione al dettaglio.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[2rem] border border-black/10 bg-white/45 p-7">
                <Layers3 className="mb-8 h-7 w-7" />
                <h3 className="text-xl font-semibold">Approccio</h3>
                <p className="mt-4 leading-7 text-black/60">
                  Ogni incarico viene sviluppato partendo dall’ascolto, dalla lettura dello stato di fatto e dalla ricerca di un equilibrio tra estetica, tecnica e budget.
                </p>
              </div>
              <div className="rounded-[2rem] border border-black/10 bg-white/45 p-7">
                <ShieldCheck className="mb-8 h-7 w-7" />
                <h3 className="text-xl font-semibold">Professionalità</h3>
                <p className="mt-4 leading-7 text-black/60">
                  Due competenze coordinate per progettazione architettonica, pratiche tecniche, consulenze, perizie e supporto nelle fasi decisionali e realizzative dell’intervento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servizi" className="bg-white px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-14 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">Servizi</p>
              <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.07em] md:text-8xl">
                Costruito intorno al tuo progetto.
              </h2>
            </div>
            <p className="max-w-3xl text-2xl leading-tight tracking-[-0.03em] text-black/70">
              Dalla nuova costruzione alla trasformazione dell’esistente: lo studio costruisce una regia progettuale capace di unire visione, precisione tecnica e qualità dello spazio.
            </p>
          </div>

          <div className="grid border-t border-black/10 md:grid-cols-2">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="group border-b border-black/10 p-7 transition hover:bg-[#f3f0ea] md:p-10 odd:md:border-r"
              >
                <div className="mb-12 flex items-start justify-between">
                  <span className="text-sm font-semibold text-black/35">0{index + 1}</span>
                  <Ruler className="h-6 w-6 text-black/35 transition group-hover:rotate-45 group-hover:text-black" />
                </div>
                <h3 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">{service.title}</h3>
                <p className="mt-5 max-w-xl text-lg leading-8 text-black/60">{service.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="metodo" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">Metodo</p>
              <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.07em] md:text-8xl">
                Il progetto è disciplina.
              </h2>
            </div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {process.map(([number, title, text]) => (
                <div key={number} className="grid gap-5 py-8 md:grid-cols-[0.25fr_0.45fr_1fr] md:items-start">
                  <span className="text-sm font-semibold text-black/35">{number}</span>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
                  <p className="text-lg leading-8 text-black/60">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="progetti" className="bg-[#151515] px-5 py-24 text-white md:px-8 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">Progetti</p>
              <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.07em] md:text-8xl">
                Progetti selezionati.
              </h2>
            </div>
            <p className="max-w-2xl text-xl leading-8 text-white/60">
              Questa sezione è pronta per essere sostituita con fotografie reali dei tuoi progetti, render, planimetrie, dettagli materici e immagini di cantiere.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.title} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#f3f0ea]">
                  <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(0,0,0,.09)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.09)_1px,transparent_1px)] [background-size:34px_34px]" />
                  <div className="absolute inset-5 grid grid-cols-4 grid-rows-5 gap-3 transition duration-500 group-hover:scale-105">
                    <div className="col-span-2 row-span-3 rounded-3xl bg-[#151515]" />
                    <div className="col-span-2 row-span-2 rounded-3xl bg-[#d7d0c5]" />
                    <div className="col-span-1 row-span-3 rounded-3xl border border-black/15" />
                    <div className="col-span-3 row-span-2 rounded-3xl bg-white" />
                  </div>
                  <span className="absolute left-5 top-5 rounded-full bg-[#151515] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                    {project.tag}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-white/40">{project.meta}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">{project.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contatti" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[1500px] rounded-[2.5rem] bg-[#151515] p-7 text-white md:p-12">
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">Contatti</p>
              <h2 className="mt-5 max-w-5xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.08em] md:text-8xl">
                Diamo forma al tuo prossimo spazio.
              </h2>
              <p className="mt-8 max-w-2xl text-xl leading-8 text-white/65">
                Raccontaci il tuo immobile, l’intervento che immagini o il problema tecnico da risolvere. Lo studio ti risponderà per fissare un primo confronto.
              </p>
            </div>

            <div className="space-y-4">
              <a href={`mailto:${studioInfo.email}`} className="group flex items-center justify-between rounded-3xl border border-white/10 bg-white/10 p-5 transition hover:bg-white hover:text-black">
                <span className="flex items-center gap-4"><Mail className="h-5 w-5" /> {studioInfo.email}</span>
                <ArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" />
              </a>
              <a href={`tel:${studioInfo.phoneHref}`} className="group flex items-center justify-between rounded-3xl border border-white/10 bg-white/10 p-5 transition hover:bg-white hover:text-black">
                <span className="flex items-center gap-4"><Phone className="h-5 w-5" /> {studioInfo.phone}</span>
                <ArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" />
              </a>
              <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/10 p-5">
                <MapPin className="h-5 w-5" /> {studioInfo.address}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 text-sm leading-7 text-white/45 md:grid-cols-4">
            <p>{studioInfo.name}<br />{studioInfo.team}</p>
            <p>{studioInfo.vat}</p>
            <p>{studioInfo.architectOrder}</p>
            <p>{studioInfo.surveyorOrder}</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-4 text-xs font-medium uppercase tracking-[0.18em] text-black/45 md:flex-row">
          <p>© 2026 {studioInfo.name}</p>
          <p>{studioInfo.city} · Architettura e progettazione</p>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </main>
  );
}
