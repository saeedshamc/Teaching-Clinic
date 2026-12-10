import { messages, Locale } from "@/i18n/config";

export function getMessages(locale: Locale) {
  return messages[locale];
}

export function t(locale: Locale, key: string): string {
  const keys = key.split(".");
  let value: any = messages[locale];
  for (const k of keys) value = value?.[k];
  return value || key;
}
