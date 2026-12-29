/**
 * Официальные курсы валют Национального банка КР для бегущей строки.
 * Берёт ежедневный XML с nbkr.kg и отдаёт его сайту в виде JSON.
 * Ответ кешируется на CDN Netlify на 1 час, чтобы не обращаться к НБКР при каждом визите.
 */

const NBKR_DAILY_URL = 'https://www.nbkr.kg/XML/daily.xml';

interface Rate {
  code: string;
  nominal: number;
  value: number;
}

function parseDaily(xml: string): { date: string; rates: Rate[] } {
  const date = /<CurrencyRates[^>]*\bDate="([^"]+)"/.exec(xml)?.[1] ?? '';
  const rates: Rate[] = [];
  const re =
    /<Currency\s+ISOCode="([A-Z]{3})"[^>]*>\s*<Nominal>\s*([\d\s]+)\s*<\/Nominal>\s*<Value>\s*([\d.,\s]+)\s*<\/Value>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) {
    const value = Number(m[3].replace(/\s/g, '').replace(',', '.'));
    const nominal = Number(m[2].replace(/\s/g, '')) || 1;
    if (Number.isFinite(value) && value > 0) {
      rates.push({ code: m[1], nominal, value });
    }
  }
  return { date, rates };
}

export default async (): Promise<Response> => {
  try {
    const res = await fetch(NBKR_DAILY_URL, { headers: { 'User-Agent': 'vik-proektirovshchik.netlify.app' } });
    if (!res.ok) throw new Error(`NBKR HTTP ${res.status}`);
    const xml = new TextDecoder('windows-1251').decode(await res.arrayBuffer());
    const data = parseDaily(xml);
    if (data.rates.length === 0) throw new Error('NBKR: no rates in response');

    return new Response(JSON.stringify({ source: 'НБКР', ...data }), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=600',
        'Netlify-CDN-Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'rates_unavailable' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
};

export const config = { path: '/api/rates' };
