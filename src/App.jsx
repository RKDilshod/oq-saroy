import { useEffect, useRef, useState } from "react";
import {
  Menu, X, Phone, Send, Camera, MessageCircle, MapPin, ArrowUp, Heart, Gem, Users,
  PartyPopper, Sparkles, ConciergeBell, UtensilsCrossed, Armchair, Star, ChevronLeft,
  ChevronRight, Navigation, ImageIcon, CheckCircle2,
} from "lucide-react";

/* =====================================================================
   TAHRIRLASH UCHUN: barcha ma'lumotlar shu yerda.
   Rasmlar: /public/images papkasiga qo'ying va yo'lini yozing
   (masalan "/images/hero.jpg"). Bo'sh qoldirilsa, belgilangan joy ko'rinadi.
   ===================================================================== */
const CONFIG = {
  name: "OQ SAROY TO'YXONASI",
  phone: "+998 00 000 00 00", // TODO: haqiqiy raqam
  telegram: "https://t.me/your_username", // TODO
  telegramUser: "your_username", // TODO (@ belgisiz)
  instagram: "https://instagram.com/your_account", // TODO
  whatsapp: "", // masalan "998901234567" — bo'sh bo'lsa tugma chiqmaydi
  address: "Toshkent, O'zbekiston", // TODO: aniq manzilni kiriting
  lat: 41.2449806,
  lng: 69.2656992,
  hero: "/images/hero.png",
  aboutImages: ["", ""],
};
const HALLS = [
  { name: "Zal nomi 1", capacity: "— mehmon (tahrirlang)", desc: "Zal haqida qisqacha tavsif shu yerga yoziladi.", img: "" },
  { name: "Zal nomi 2", capacity: "— mehmon (tahrirlang)", desc: "Zal haqida qisqacha tavsif shu yerga yoziladi.", img: "" },
  { name: "Zal nomi 3", capacity: "— mehmon (tahrirlang)", desc: "Zal haqida qisqacha tavsif shu yerga yoziladi.", img: "" },
];
const GALLERY = Array.from({ length: 8 }, (_, i) => ({ src: "", alt: `Galereya rasmi ${i + 1}` }));
const SERVICES = [
  { icon: Heart, title: "To'y marosimlari", text: "Nikoh to'yi uchun nafis va yaxlit tashkil etilgan marosim." },
  { icon: Gem, title: "Unashtiruv marosimlari", text: "Yaqinlaringiz davrasida samimiy va chiroyli unashtiruv." },
  { icon: Users, title: "Oilaviy tantanalar", text: "Tug'ilgan kun, yubiley va oilaviy yig'inlar uchun qulay muhit." },
  { icon: PartyPopper, title: "Maxsus tadbirlar", text: "Sizning g'oyangizga mos xususiy va korporativ tadbirlar." },
  { icon: ConciergeBell, title: "Professional xizmat", text: "Mehmonlarni kutib olishdan to'xtamagan e'tiborli xizmat." },
  { icon: UtensilsCrossed, title: "Katering", text: "Menyu bo'yicha tafsilotlarni menejer bilan kelishib oling." },
];
const WHY = [
  { icon: Sparkles, title: "Nafis muhit", text: "Tantanaga yarashadigan yorug' va ishonchli atmosfera." },
  { icon: ConciergeBell, title: "Professional xizmat", text: "Tayyorgarlikdan tadbir yakunigacha yoningizda." },
  { icon: Gem, title: "Go'zal interyer", text: "Har bir tafsilot ehtiyotkorlik bilan o'ylangan." },
  { icon: Armchair, title: "Qulay sharoit", text: "Mehmonlaringiz o'zini erkin his qiladi." },
  { icon: Star, title: "Unutilmas bayram", text: "Xotirada uzoq qoladigan kun uchun mukammal maskan." },
];
const NAV = [
  ["home", "Bosh sahifa"], ["about", "Biz haqimizda"], ["halls", "Zallar"], ["services", "Xizmatlar"],
  ["gallery", "Galereya"], ["location", "Manzil"], ["contact", "Aloqa"],
];
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${CONFIG.lat},${CONFIG.lng}`;
const MAP_EMBED = `https://www.google.com/maps?q=${CONFIG.lat},${CONFIG.lng}&z=17&output=embed`;

/* ------------------------------ yordamchilar ------------------------------ */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (el.classList.add("in"), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useReveal();
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>{children}</div>;
}
function Img({ src, alt, className = "", label = "Rasm joyi" }) {
  const [bad, setBad] = useState(!src);
  if (bad)
    return (
      <div role="img" aria-label={alt} className={`placeholder flex flex-col items-center justify-center gap-2 text-gold/80 ${className}`}>
        <ImageIcon size={28} strokeWidth={1.2} />
        <span className="text-xs tracking-widest uppercase">{label}</span>
      </div>
    );
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} className={`object-cover ${className}`} />;
}
function SectionTitle({ eyebrow, title, text, light }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
      <h2 className={`font-serif text-4xl md:text-5xl ${light ? "text-ivory" : "text-navy"}`}>{title}</h2>
      <div className="mx-auto my-5 h-px w-20 bg-gold" />
      {text && <p className={light ? "text-ivory/70" : "text-navy/65"}>{text}</p>}
    </Reveal>
  );
}
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const btnGold = "inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-medium tracking-wide text-navy transition hover:-translate-y-0.5 hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30";
const btnGlass = "inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-medium tracking-wide text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20";

/* -------------------------------- komponentlar ------------------------------ */
function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 1400); return () => clearTimeout(t); }, []);
  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy transition-opacity duration-700 ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}>
      <Gem className="animate-pulse text-gold" size={40} strokeWidth={1.2} />
      <p className="mt-5 font-serif text-2xl tracking-[0.3em] text-ivory">OQ SAROY</p>
      <div className="mt-6 h-px w-32 overflow-hidden bg-white/15"><div className="loader-bar h-full bg-gold" /></div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const nav = (id) => { setOpen(false); go(id); };
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-navy/85 py-3 shadow-xl backdrop-blur-lg" : "py-5"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <button onClick={() => nav("home")} className="font-serif text-xl tracking-[0.2em] text-ivory">
          OQ <span className="text-gold">SAROY</span>
        </button>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Asosiy menyu">
          {NAV.map(([id, label]) => (
            <button key={id} onClick={() => nav(id)} className="link-underline text-sm tracking-wide text-ivory/85 hover:text-gold">{label}</button>
          ))}
        </nav>
        <button onClick={() => setOpen(!open)} className="text-ivory lg:hidden" aria-label="Menyuni ochish">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className={`overflow-hidden transition-all duration-500 lg:hidden ${open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="flex flex-col px-5 pb-4 pt-3">
          {NAV.map(([id, label]) => (
            <button key={id} onClick={() => nav(id)} className="border-b border-white/10 py-3 text-left text-ivory/90">{label}</button>
          ))}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy">
      <Img src={CONFIG.hero} alt="OQ SAROY to'yxonasi zali" label="Hero rasmi (CONFIG.hero)" className="hero-img absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/90" />
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <p className="hero-in mb-6 text-xs uppercase tracking-[0.5em] text-gold" style={{ animationDelay: ".2s" }}>Toshkent · O'zbekiston</p>
        <h1 className="hero-in font-serif text-5xl leading-tight text-ivory sm:text-6xl md:text-7xl" style={{ animationDelay: ".4s" }}>
          OQ SAROY <span className="block text-gold">TO'YXONASI</span>
        </h1>
        <p className="hero-in mx-auto mt-7 max-w-xl text-lg text-ivory/80" style={{ animationDelay: ".7s" }}>
          Hayotingizdagi eng unutilmas kun uchun mukammal maskan.
        </p>
        <div className="hero-in mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: "1s" }}>
          <button onClick={() => go("halls")} className={btnGold}>Joyni ko'rish</button>
          <button onClick={() => go("contact")} className={btnGlass}>Bog'lanish</button>
        </div>
      </div>
      <button onClick={() => go("about")} aria-label="Pastga" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/80">
        <div className="h-12 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </button>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal className="relative">
          <Img src={CONFIG.aboutImages[0]} alt="To'yxona ichki ko'rinishi" className="aspect-[4/5] w-full rounded-t-[10rem] rounded-b-2xl shadow-2xl" />
          <Img src={CONFIG.aboutImages[1]} alt="To'yxona dekori" className="absolute -bottom-8 -right-3 hidden aspect-square w-2/5 rounded-2xl border-8 border-ivory shadow-xl md:flex" />
        </Reveal>
        <Reveal delay={150}>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-gold">Biz haqimizda</p>
          <h2 className="font-serif text-4xl text-navy md:text-5xl">Orzularingiz ushaladigan maskan</h2>
          <div className="my-6 h-px w-20 bg-gold" />
          <div className="space-y-4 text-navy/70">
            <p>OQ SAROY TO'YXONASI — Toshkentda joylashgan, nafislik va samimiy mehmondo'stlikni uyg'unlashtirgan to'yxona. Bizning maqsadimiz — hayotingizdagi eng muhim kunlar yengil, go'zal va esda qolarli o'tishi.</p>
            <p>Yorug' muhit, ehtiyotkorlik bilan o'ylangan interyer va e'tiborli xizmat bilan nikoh to'yi, unashtiruv va oilaviy tantanalaringizni sizning xohishingizga mos tashkil etishga yordam beramiz.</p>
            <p className="text-sm italic text-navy/45">Matnni o'zingizning haqiqiy ma'lumotlaringiz bilan almashtiring (src/App.jsx → About).</p>
          </div>
          <button onClick={() => go("contact")} className={`${btnGold} mt-8`}>Band qilish</button>
        </Reveal>
      </div>
    </section>
  );
}

function Lightbox({ items, index, setIndex }) {
  useEffect(() => {
    if (index === null) return;
    const k = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") setIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [index, items.length, setIndex]);
  if (index === null) return null;
  const it = items[index];
  const arrow = "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-gold hover:text-navy";
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-md" onClick={() => setIndex(null)} role="dialog" aria-modal="true">
      <button className="absolute right-5 top-5 text-white" aria-label="Yopish"><X size={30} /></button>
      <button className={`${arrow} left-3 md:left-8`} aria-label="Oldingi" onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + items.length) % items.length); }}><ChevronLeft /></button>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-5xl">
        <Img src={it.src} alt={it.alt} className="max-h-[80vh] min-h-[50vh] w-full rounded-xl" />
        <p className="mt-3 text-center text-sm text-ivory/70">{it.alt} · {index + 1}/{items.length}</p>
      </div>
      <button className={`${arrow} right-3 md:right-8`} aria-label="Keyingi" onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % items.length); }}><ChevronRight /></button>
    </div>
  );
}

function Halls() {
  const [idx, setIdx] = useState(null);
  const items = HALLS.map((h) => ({ src: h.img, alt: h.name }));
  return (
    <section id="halls" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="Zallarimiz" title="To'y zallarimiz" text="Zal nomlari va sig'imi vaqtincha belgilangan — HALLS ro'yxatida o'zgartiring." />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {HALLS.map((h, i) => (
            <Reveal key={i} delay={i * 120}>
              <article className="group overflow-hidden rounded-2xl bg-ivory shadow-lg shadow-navy/5 transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <button onClick={() => setIdx(i)} className="block w-full overflow-hidden" aria-label={`${h.name} rasmini ochish`}>
                  <Img src={h.img} alt={h.name} className="aspect-[4/3] w-full transition duration-700 group-hover:scale-110" />
                </button>
                <div className="p-7">
                  <h3 className="font-serif text-2xl text-navy">{h.name}</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm text-gold-dark"><Users size={16} /> {h.capacity}</p>
                  <p className="mt-3 text-navy/65">{h.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={items} index={idx} setIndex={setIdx} />
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-navy py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle light eyebrow="Xizmatlar" title="Bizning xizmatlarimiz" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-gold/60 hover:bg-white/10">
                <div className="mb-5 inline-flex rounded-full border border-gold/40 p-3.5 text-gold transition group-hover:bg-gold group-hover:text-navy"><Icon size={24} strokeWidth={1.4} /></div>
                <h3 className="font-serif text-2xl text-ivory">{title}</h3>
                <p className="mt-2 text-ivory/65">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [idx, setIdx] = useState(null);
  return (
    <section id="gallery" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="Galereya" title="Foto galereya" text="Rasmlarni GALLERY ro'yxatiga qo'shing — hozircha belgilangan joylar ko'rsatilgan." />
        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 md:gap-4">
          {GALLERY.map((g, i) => {
            const big = i === 0 || i === 5;
            return (
              <Reveal key={i} delay={(i % 4) * 80} className={big ? "col-span-2 row-span-2" : ""}>
                <button onClick={() => setIdx(i)} className="group relative block h-full w-full overflow-hidden rounded-xl" aria-label={g.alt}>
                  <Img src={g.src} alt={g.alt} className="h-full w-full transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 flex items-center justify-center bg-navy/0 opacity-0 transition duration-500 group-hover:bg-navy/40 group-hover:opacity-100">
                    <Sparkles className="text-gold" />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
      <Lightbox items={GALLERY} index={idx} setIndex={setIdx} />
    </section>
  );
}

function Why() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle eyebrow="Afzalliklar" title="Nega aynan biz?" />
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {WHY.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90} className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold text-navy shadow-lg shadow-gold/30"><Icon strokeWidth={1.4} /></div>
              <h3 className="font-serif text-xl text-navy">{title}</h3>
              <p className="mt-2 text-sm text-navy/60">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="bg-navy py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle light eyebrow="Manzil" title="Bizni toping" text={CONFIG.address} />
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-gold/30 shadow-2xl">
            <iframe title="OQ SAROY TO'YXONASI xaritada" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full" />
          </div>
          <div className="mt-8 text-center">
            <a href={DIRECTIONS} target="_blank" rel="noreferrer" className={btnGold}><Navigation size={18} /> Google Maps orqali yo'nalish</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BookingForm() {
  const empty = { name: "", phone: "", date: "", guests: "", message: "", website: "" };
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const [sending, setSending] = useState(false);
  const [srvErr, setSrvErr] = useState("");
  const today = new Date().toISOString().split("T")[0];
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (f.name.trim().length < 3) e.name = "Ismingizni kiriting";
    if (f.phone.replace(/\D/g, "").length < 9) e.phone = "Telefon raqamini to'g'ri kiriting";
    if (!f.date) e.date = "Sanani tanlang";
    else if (f.date < today) e.date = "O'tib ketgan sanani tanlab bo'lmaydi";
    if (!f.guests || Number(f.guests) < 1) e.guests = "Mehmonlar sonini kiriting";
    return e;
  };
  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) return;
    setSending(true); setSrvErr("");
    try {
      const r = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || "So'rovni yuborib bo'lmadi");
      setDone({ id: data.id });
      setF(empty);
    } catch (x) {
      setSrvErr(x.message || "Server bilan aloqa yo'q. Iltimos, telefon orqali bog'laning.");
    } finally { setSending(false); }
  };
  const field = "w-full rounded-xl border bg-white/90 px-4 py-3 text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";
  const Field = ({ k, label, children }) => (
    <label className="block">
      <span className="mb-1.5 block text-sm text-ivory/80">{label}</span>
      {children}
      {err[k] && <span className="mt-1 block text-xs text-red-300">{err[k]}</span>}
    </label>
  );

  if (done)
    return (
      <div className="rounded-3xl border border-gold/40 bg-white/10 p-8 text-center backdrop-blur-xl">
        <CheckCircle2 className="mx-auto text-gold" size={48} strokeWidth={1.3} />
        <h3 className="mt-4 font-serif text-2xl text-ivory">So'rovingiz qabul qilindi</h3>
        <p className="mt-3 text-ivory/75">Raqam: <b>{done.id}</b>. Menejerimiz siz bilan bog'lanib, sana va tafsilotlarni kelishadi. Band qilish <b>menejer tasdiqlaguncha tasdiqlangan hisoblanmaydi</b>.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={CONFIG.telegram} target="_blank" rel="noreferrer" className={btnGold}><Send size={16} /> Telegram</a>
          <a href={`tel:${CONFIG.phone.replace(/\s/g, "")}`} className={btnGlass}><Phone size={16} /> Qo'ng'iroq qilish</a>
        </div>
        <button onClick={() => setDone(null)} className="mt-5 text-sm text-gold underline">Yangi so'rov</button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl md:p-8">
      <Field k="name" label="To'liq ism"><input className={`${field} ${err.name ? "border-red-400" : "border-transparent"}`} value={f.name} onChange={set("name")} placeholder="Ismingiz" /></Field>
      <Field k="phone" label="Telefon raqami"><input type="tel" className={`${field} ${err.phone ? "border-red-400" : "border-transparent"}`} value={f.phone} onChange={set("phone")} placeholder="+998 90 123 45 67" /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field k="date" label="Tadbir sanasi"><input type="date" min={today} className={`${field} ${err.date ? "border-red-400" : "border-transparent"}`} value={f.date} onChange={set("date")} /></Field>
        <Field k="guests" label="Mehmonlar soni"><input type="number" min="1" className={`${field} ${err.guests ? "border-red-400" : "border-transparent"}`} value={f.guests} onChange={set("guests")} placeholder="300" /></Field>
      </div>
      <Field k="message" label="Qo'shimcha xabar"><textarea rows="3" className={`${field} border-transparent`} value={f.message} onChange={set("message")} placeholder="Istaklaringiz..." /></Field>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set("website")} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {srvErr && <p className="rounded-xl bg-red-500/15 p-3 text-sm text-red-200">{srvErr}</p>}
      <button type="submit" disabled={sending} className={`${btnGold} w-full disabled:opacity-60`}>{sending ? "Yuborilmoqda..." : "So'rov yuborish"}</button>
    </form>
  );
}

function Contact() {
  const row = "flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-ivory transition hover:border-gold/60 hover:bg-white/10";
  return (
    <section id="contact" className="bg-gradient-to-b from-navy to-[#0a1224] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle light eyebrow="Aloqa" title="Band qilish va bog'lanish" text="Sana va mehmonlar sonini yuboring — menejerimiz siz bilan bog'lanadi." />
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="space-y-4">
            <a href={`tel:${CONFIG.phone.replace(/\s/g, "")}`} className={row}><Phone className="text-gold" /><div><p className="text-xs text-ivory/50">Telefon</p><p>{CONFIG.phone}</p></div></a>
            <a href={CONFIG.telegram} target="_blank" rel="noreferrer" className={row}><Send className="text-gold" /><div><p className="text-xs text-ivory/50">Telegram</p><p>@{CONFIG.telegramUser}</p></div></a>
            <a href={CONFIG.instagram} target="_blank" rel="noreferrer" className={row}><Camera className="text-gold" /><div><p className="text-xs text-ivory/50">Instagram</p><p>Sahifamizga o'tish</p></div></a>
            <a href={DIRECTIONS} target="_blank" rel="noreferrer" className={row}><MapPin className="text-gold" /><div><p className="text-xs text-ivory/50">Manzil</p><p>{CONFIG.address}</p></div></a>
          </Reveal>
          <Reveal delay={150}><BookingForm /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-[#0a1224] py-12 text-center">
      <p className="font-serif text-2xl tracking-[0.25em] text-ivory">OQ <span className="text-gold">SAROY</span></p>
      <p className="mt-2 text-sm text-ivory/50">Hayotingizdagi eng unutilmas kun uchun mukammal maskan.</p>
      <div className="mt-6 flex items-center justify-center gap-4 text-gold">
        <a href={CONFIG.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="rounded-full border border-gold/40 p-3 transition hover:bg-gold hover:text-navy"><Send size={18} /></a>
        <a href={CONFIG.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-gold/40 p-3 transition hover:bg-gold hover:text-navy"><Camera size={18} /></a>
        <a href={`tel:${CONFIG.phone.replace(/\s/g, "")}`} aria-label="Telefon" className="rounded-full border border-gold/40 p-3 transition hover:bg-gold hover:text-navy"><Phone size={18} /></a>
      </div>
      <p className="mt-6 text-sm text-ivory/60">{CONFIG.phone} · {CONFIG.address}</p>
      <p className="mt-2 text-xs text-ivory/35">© {new Date().getFullYear()} {CONFIG.name}. Barcha huquqlar himoyalangan.</p>
    </footer>
  );
}

function Floating() {
  const [top, setTop] = useState(false);
  useEffect(() => {
    const f = () => setTop(window.scrollY > 600);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const b = "flex h-13 w-13 h-[52px] w-[52px] items-center justify-center rounded-full shadow-xl transition hover:-translate-y-1";
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Yuqoriga"
        className={`${b} bg-navy text-gold ring-1 ring-gold/50 ${top ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}><ArrowUp /></button>
      {CONFIG.whatsapp && (
        <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={`${b} bg-[#25D366] text-white`}><MessageCircle /></a>
      )}
      <a href={CONFIG.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className={`${b} bg-[#229ED9] text-white`}><Send /></a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero /><About /><Halls /><Services /><Gallery /><Why /><Location /><Contact />
      </main>
      <Footer />
      <Floating />
    </>
  );
}
