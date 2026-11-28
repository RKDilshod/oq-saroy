// Netlify Function: POST /api/bookings  ->  Telegram'ga xabar yuboradi
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Ruxsat etilmagan" }, 405);
  let b;
  try { b = await req.json(); } catch { return json({ error: "Noto'g'ri so'rov" }, 400); }

  if (clean(b.website, 50)) return json({ id: "OK" }, 201); // honeypot: botlar uchun

  const d = {
    name: clean(b.name, 100), phone: clean(b.phone, 25), date: clean(b.date, 10),
    guests: Number(b.guests), message: clean(b.message, 1000),
  };
  const digits = d.phone.replace(/\D/g, "");
  const dt = new Date(d.date + "T00:00:00Z");
  const yesterday = Date.now() - 2 * 864e5;
  if (d.name.length < 3) return json({ error: "Ismni to'g'ri kiriting" }, 400);
  if (!/^\+?[\d\s()-]+$/.test(d.phone) || digits.length < 9 || digits.length > 15) return json({ error: "Telefon raqami noto'g'ri" }, 400);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date) || isNaN(dt) || dt.getTime() < yesterday) return json({ error: "Sana noto'g'ri" }, 400);
  if (!Number.isInteger(d.guests) || d.guests < 1 || d.guests > 5000) return json({ error: "Mehmonlar soni noto'g'ri" }, 400);

  const token = Netlify.env.get("TELEGRAM_BOT_TOKEN");
  const chat = Netlify.env.get("TELEGRAM_CHAT_ID");
  if (!token || !chat) return json({ error: "Server sozlanmagan. Iltimos, telefon orqali bog'laning." }, 500);

  const id = crypto.randomUUID().slice(0, 8).toUpperCase();
  const text = `🆕 Yangi so'rov #${id}\n👤 ${d.name}\n📞 ${d.phone}\n📅 ${d.date}\n👥 ${d.guests}\n💬 ${d.message || "—"}`;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text }), signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error("Telegram " + r.status);
  } catch (e) {
    console.error("Telegram xato:", e.message);
    return json({ error: "So'rovni yuborib bo'lmadi. Iltimos, telefon orqali bog'laning." }, 502);
  }
  return json({ id }, 201);
};

export const config = { path: "/api/bookings" };