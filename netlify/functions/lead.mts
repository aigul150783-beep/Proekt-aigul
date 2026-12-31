/**
 * Заявки с сайта → Telegram.
 * Принимает POST /api/lead с данными формы и отправляет сообщение в Telegram-бот.
 *
 * Нужны две переменные окружения в Netlify (Project configuration → Environment variables):
 *   TELEGRAM_BOT_TOKEN — токен бота от @BotFather (секрет, хранится только в Netlify);
 *   TELEGRAM_CHAT_ID   — ID чата, куда слать заявки (ваш личный ID или ID группы).
 */

declare const process: { env: Record<string, string | undefined> };

interface LeadPayload {
  name?: unknown;
  phone?: unknown;
  objectType?: unknown;
  area?: unknown;
  comment?: unknown;
  estimate?: unknown;
  lang?: unknown;
  website?: unknown; // скрытое поле-ловушка для спам-ботов
}

const MAX_BODY_BYTES = 10_000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const clean = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error('lead: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set');
    return json({ ok: false, error: 'not_configured' }, 500);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, error: 'too_large' }, 413);

  let data: LeadPayload;
  try {
    data = JSON.parse(raw) as LeadPayload;
  } catch {
    return json({ ok: false, error: 'bad_json' }, 400);
  }

  // Спам-бот заполнил скрытое поле — делаем вид, что всё хорошо, но ничего не отправляем.
  if (clean(data.website, 200)) return json({ ok: true });

  const name = clean(data.name, 80);
  const phone = clean(data.phone, 30);
  const phoneDigits = phone.replace(/\D/g, '');
  if (name.length < 2 || phoneDigits.length < 9 || phoneDigits.length > 15) {
    return json({ ok: false, error: 'invalid' }, 422);
  }

  const objectType = clean(data.objectType, 80);
  const area = clean(data.area, 10).replace(/[^\d]/g, '');
  const comment = clean(data.comment, 1000);
  const estimate = clean(data.estimate, 1500);
  const lang = clean(data.lang, 2) === 'ky' ? 'кыргызча' : 'русский';

  // Номер для ссылки WhatsApp: 0700123456 / 700123456 → 996700123456
  const waDigits =
    phoneDigits.length === 10 && phoneDigits.startsWith('0')
      ? `996${phoneDigits.slice(1)}`
      : phoneDigits.length === 9
        ? `996${phoneDigits}`
        : phoneDigits;

  const time = new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Bishkek' });

  const lines = [
    '🆕 <b>Новая заявка с сайта</b>',
    '',
    `👤 <b>Имя:</b> ${escapeHtml(name)}`,
    `📞 <b>Телефон:</b> ${escapeHtml(phone)}`,
    objectType ? `🏠 <b>Объект:</b> ${escapeHtml(objectType)}` : null,
    area ? `📐 <b>Площадь:</b> ${escapeHtml(area)} м²` : null,
    comment ? `💬 <b>Комментарий:</b>\n${escapeHtml(comment)}` : null,
    estimate ? `🧮 <b>Расчёт калькулятора:</b>\n${escapeHtml(estimate)}` : null,
    '',
    `🌐 Язык сайта: ${lang} · ${time}`,
    `💬 WhatsApp: https://wa.me/${waDigits}`,
  ].filter((line): line is string => line !== null);

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });
    if (!res.ok) {
      console.error('lead: Telegram API error', res.status, await res.text());
      return json({ ok: false, error: 'telegram_failed' }, 502);
    }
  } catch (err) {
    console.error('lead: Telegram request failed', err);
    return json({ ok: false, error: 'telegram_failed' }, 502);
  }

  return json({ ok: true });
};

export const config = { path: '/api/lead' };
