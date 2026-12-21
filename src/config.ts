/**
 * Единое место для контактов и цен.
 * Меняйте значения только здесь — они подставятся во все разделы сайта
 * и в обе языковые версии (кыргызскую и русскую).
 */

export const CONTACTS = {
  /** Основной номер: звонки, WhatsApp, Telegram. Только цифры, без "+". */
  mainPhone: '996225465572',
  /** Дополнительный номер для звонков. */
  secondPhone: '996500238883',
} as const;

/** Ссылка на WhatsApp, при необходимости с готовым текстом сообщения. */
export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${CONTACTS.mainPhone}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function telegramUrl(): string {
  return `https://t.me/+${CONTACTS.mainPhone}`;
}

export function telUrl(phone: string): string {
  return `tel:+${phone}`;
}

/** +996225465572 → +996 225 465 572 */
export function formatPhone(phone: string): string {
  return `+${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6, 9)} ${phone.slice(9)}`;
}

/** 15000 → "15 000" */
export function formatNumber(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export const PRICING = {
  /** Калькулятор: цена за м² и минимальная стоимость проекта (сом). */
  objects: {
    house: { ratePerSqm: 100, minPrice: 10000 },
    commercial: { ratePerSqm: 130, minPrice: 15000 },
  },
  /** Калькулятор: дополнительные расчёты (сом). */
  addons: {
    pump: 2000,
    septic: 2500,
    grease: 3000,
  },
  /** Раздел «Услуги»: цена «от» (сом). */
  services: {
    consultation: 2000,
    house: 10000,
    commercial: 15000,
  },
} as const;
