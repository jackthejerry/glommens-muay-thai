// app/page.tsx  –  Glommens Muay Thai startsida
// Next.js 14 + Tailwind CSS

import Link from "next/link";

// ─── Data ────────────────────────────────────────────────────────────────────

const quickCards = [
  {
    title: "Schema",
    text: "Se aktuella träningstider och pass.",
    cta: "Visa schema",
    href: "#schema",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    title: "Priser & Medlemskap",
    text: "Information om avgifter och hur du går med.",
    cta: "Se priser",
    href: "#priser",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v1m0 8v1M9.5 9.5A2.5 2.5 0 0 1 12 8h.5A2 2 0 0 1 12 12h-1a2 2 0 0 0 0 4h1.5A2.5 2.5 0 0 0 14.5 14" />
      </svg>
    ),
  },
  {
    title: "Kontakt & Hitta hit",
    text: "Adress, karta och kontaktuppgifter.",
    cta: "Kontakta oss",
    href: "#kontakt",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
];

const schedule = [
  { day: "Måndag", time: "18:00", name: "Barn & Ungdom", level: "6–16 år" },
  { day: "Tisdag", time: "19:00", name: "Vuxna – Nybörjare", level: "Alla nivåer" },
  { day: "Onsdag", time: "18:30", name: "Fortsättning", level: "Med erfarenhet" },
  { day: "Torsdag", time: "19:00", name: "Öppet pass", level: "Alla nivåer" },
  { day: "Lördag", time: "10:00", name: "Sparring & Teknik", level: "Avancerade" },
];

const news = [
  {
    date: "20 apr 2025",
    title: "Tävling i helgen – lycka till!",
    excerpt: "Fyra av våra medlemmar tävlar i SM-kvalet i Göteborg på lördag. Kryssa tårna!",
    href: "#nyheter",
  },
  {
    date: "8 apr 2025",
    title: "Nya träningstider från maj",
    excerpt: "Från och med 1 maj utökar vi med ett extra pass på torsdagar kl 17:30 för ungdomar.",
    href: "#nyheter",
  },
  {
    date: "2 apr 2025",
    title: "Resultat från cupen i Halmstad",
    excerpt: "Starkt resultat – tre medaljer hem till Falkenberg. Läs hela rapporten här.",
    href: "#nyheter",
  },
];

const stats = [
  { value: "80–90", label: "Betalande medlemmar" },
  { value: "2010", label: "Grundat" },
  { value: "5+", label: "Pass per vecka" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function Navbar() {
  const links = [
    { label: "Schema", href: "#schema" },
    { label: "Priser", href: "#priser" },
    { label: "Kontakt", href: "#kontakt" },
    { label: "Nyheter", href: "#nyheter" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo / Club name */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="text-red-600 font-black text-xl tracking-tight leading-none">GMT</span>
          <span className="hidden sm:block text-white font-semibold text-sm tracking-wide leading-tight">
            Glommens<br />
            <span className="text-zinc-400 font-normal">Muay Thai</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="px-4 py-2 text-sm text-zinc-300 hover:text-white rounded-md hover:bg-zinc-800 transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile: hamburger icon (simplified, no JS state here) */}
        <div className="md:hidden flex items-center gap-4">
          {links.slice(0, 2).map((l) => (
            <Link key={l.label} href={l.href} className="text-sm text-zinc-300 hover:text-white transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950">
      {/* Background texture / pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 39px, #ffffff 39px, #ffffff 40px),
            repeating-linear-gradient(90deg, transparent, transparent 39px, #ffffff 39px, #ffffff 40px)`,
        }}
      />
      {/* Red accent glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto pt-24 pb-16">
        {/* Eyebrow */}
        <p className="text-red-500 text-sm font-semibold tracking-[0.2em] uppercase mb-6">
          Falkenberg, Sverige
        </p>

        {/* Heading */}
        <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tight leading-[0.95] mb-6">
          Glommens<br />
          <span className="text-red-600">Muay Thai</span>
        </h1>

        <p className="text-zinc-400 text-lg sm:text-xl mb-3 font-medium">
          Thaiboxning i Falkenberg sedan 2010
        </p>
        <p className="text-zinc-500 text-base sm:text-lg mb-10 max-w-lg mx-auto leading-relaxed">
          En etablerad klubb för barn, ungdomar och vuxna – oavsett nivå.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="#schema"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-semibold text-base rounded-lg transition-colors"
          >
            Se schema
          </Link>
          <Link
            href="#kontakt"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-transparent border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold text-base rounded-lg transition-colors"
          >
            Hitta hit
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-8 bg-zinc-500" />
        <span className="text-zinc-500 text-xs tracking-widest uppercase">Scrolla</span>
      </div>
    </section>
  );
}

function QuickCards() {
  return (
    <section className="bg-zinc-900 border-b border-zinc-800 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group flex flex-col gap-4 bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 hover:border-zinc-600 rounded-xl p-6 transition-all"
          >
            <div className="text-red-500 group-hover:text-red-400 transition-colors">
              {card.icon}
            </div>
            <div>
              <h2 className="text-white font-bold text-lg mb-1">{card.title}</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">{card.text}</p>
            </div>
            <span className="mt-auto inline-flex items-center gap-1.5 text-red-500 group-hover:text-red-400 text-sm font-semibold transition-colors">
              {card.cta}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <section id="schema" className="bg-zinc-950 py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-red-500 text-xs font-semibold tracking-widest uppercase mb-2">Träningstider</p>
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight">Kommande pass</h2>
        </div>

        <ul className="divide-y divide-zinc-800">
          {schedule.map((s) => (
            <li key={s.day + s.time} className="flex items-center justify-between py-4 gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-20 shrink-0">
                  <p className="text-zinc-400 text-xs uppercase tracking-wider font-medium">{s.day}</p>
                  <p className="text-white text-xl font-black leading-none mt-0.5">{s.time}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-base truncate">{s.name}</p>
                  <p className="text-zinc-500 text-sm">{s.level}</p>
                </div>
              </div>
              <span className="shrink-0 px-3 py-1 rounded-full bg-zinc-800 text-zinc-400 text-xs font-medium border border-zinc-700">
                {s.level}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href="#schema"
            className="inline-flex items-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
          >
            Se hela schemat
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

function News() {
  return (
    <section id="nyheter" className="bg-zinc-900 py-16 px-4 sm:px-6 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-red-500 text-xs font-semibold tracking-widest uppercase mb-2">Aktuellt</p>
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight">Senaste nytt från klubben</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {news.map((n) => (
            <Link
              key={n.title}
              href={n.href}
              className="group flex flex-col gap-3 bg-zinc-800 hover:bg-zinc-800/80 border border-zinc-700 hover:border-zinc-600 rounded-xl p-5 transition-all"
            >
              <p className="text-zinc-500 text-xs font-medium">{n.date}</p>
              <h3 className="text-white font-bold text-base leading-snug group-hover:text-red-400 transition-colors">
                {n.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{n.excerpt}</p>
              <span className="mt-auto text-red-500 text-xs font-semibold group-hover:text-red-400 transition-colors">
                Läs mer →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="#nyheter"
            className="inline-flex items-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
          >
            Alla nyheter
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-zinc-950 py-16 px-4 sm:px-6 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-red-500 text-xs font-semibold tracking-widest uppercase mb-2">Om klubben</p>
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight mb-4 leading-tight">
            En trygg och etablerad<br />
            klubb i Falkenberg
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            Glommens Muay Thai har funnits sedan 2010 och samlar medlemmar i alla åldrar. Här tränar vi
            thaiboxning med fokus på teknik, gemenskap och utveckling – oavsett om du är nybörjare eller
            erfaren utövare.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <span className="text-red-500 text-3xl sm:text-4xl font-black leading-none mb-2">{s.value}</span>
              <span className="text-zinc-400 text-xs leading-tight">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontakt" className="bg-zinc-900 py-16 px-4 sm:px-6 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-red-500 text-xs font-semibold tracking-widest uppercase mb-2">Hitta hit</p>
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight">Kontakt & adress</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Address */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6">
            <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium mb-3">Adress</p>
            <p className="text-white font-semibold text-base">Glommens Muay Thai</p>
            <p className="text-zinc-400 text-sm mt-1">Träningsgatan 1<br />311 XX Falkenberg</p>
          </div>

          {/* Contact */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6">
            <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium mb-3">Kontakt</p>
            <p className="text-zinc-400 text-sm">
              <span className="text-zinc-300 font-medium">E-post:</span><br />
              <a href="mailto:info@glommensmuaythai.se" className="text-red-500 hover:text-red-400 transition-colors">
                info@glommensmuaythai.se
              </a>
            </p>
            <p className="text-zinc-400 text-sm mt-3">
              <span className="text-zinc-300 font-medium">Telefon:</span><br />
              <a href="tel:+46700000000" className="text-red-500 hover:text-red-400 transition-colors">
                070-000 00 00
              </a>
            </p>
          </div>

          {/* Hours */}
          <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6">
            <p className="text-zinc-500 text-xs uppercase tracking-wider font-medium mb-3">Öppettider</p>
            <div className="space-y-1.5 text-sm text-zinc-400">
              <div className="flex justify-between">
                <span>Måndag–Fredag</span>
                <span className="text-zinc-300">17:00–21:00</span>
              </div>
              <div className="flex justify-between">
                <span>Lördag</span>
                <span className="text-zinc-300">09:00–12:00</span>
              </div>
              <div className="flex justify-between">
                <span>Söndag</span>
                <span className="text-zinc-500">Stängt</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Junior",
      age: "Under 18 år",
      price: "299",
      note: "per månad",
      features: ["Obegränsat antal pass", "Tävlingslicens ingår", "Skyddsutrustning inkluderas"],
    },
    {
      name: "Vuxen",
      age: "18+ år",
      price: "399",
      note: "per månad",
      features: ["Obegränsat antal pass", "Tävlingslicens ingår", "Fri träning alla nivåer"],
      highlight: true,
    },
    {
      name: "Prova på",
      age: "Alla åldrar",
      price: "0",
      note: "Gratis första gången",
      features: ["Kom och testa ett pass", "Ingen föranmälan", "Utrustning kan lånas"],
    },
  ];

  return (
    <section id="priser" className="bg-zinc-950 py-16 px-4 sm:px-6 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-red-500 text-xs font-semibold tracking-widest uppercase mb-2">Avgifter</p>
          <h2 className="text-white text-3xl sm:text-4xl font-black tracking-tight">Priser & Medlemskap</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-xl p-6 border transition-all ${
                p.highlight
                  ? "bg-zinc-800 border-red-700"
                  : "bg-zinc-900 border-zinc-800"
              }`}
            >
              {p.highlight && (
                <span className="self-start mb-3 px-3 py-1 rounded-full bg-red-700 text-white text-xs font-semibold tracking-wide">
                  Vanligast
                </span>
              )}
              <p className="text-zinc-400 text-xs font-medium uppercase tracking-wider mb-1">{p.age}</p>
              <h3 className="text-white font-black text-2xl mb-1">{p.name}</h3>
              <div className="mt-3 mb-5">
                <span className="text-white text-4xl font-black">{p.price}</span>
                {p.price !== "0" && <span className="text-zinc-500 text-sm ml-1">kr</span>}
                <p className="text-zinc-500 text-sm mt-0.5">{p.note}</p>
              </div>
              <ul className="space-y-2 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-zinc-400">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 111.414-1.414L8.414 12.172l7.879-7.879a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="#kontakt"
                className={`mt-6 inline-flex justify-center items-center px-5 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  p.highlight
                    ? "bg-red-600 hover:bg-red-500 text-white"
                    : "border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white"
                }`}
              >
                {p.price === "0" ? "Kontakta oss" : "Kontakta oss"}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 text-zinc-600 text-sm">
          * Priser är ungefärliga. Kontakta oss för aktuella uppgifter.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-red-600 font-black text-lg">GMT</span>
          <span className="text-zinc-500 text-sm">Glommens Muay Thai · Falkenberg</span>
        </div>
        <p className="text-zinc-600 text-sm">© {new Date().getFullYear()} Glommens Muay Thai</p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 font-sans antialiased">
      <Navbar />
      <Hero />
      <QuickCards />
      <Schedule />
      <Pricing />
      <News />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
