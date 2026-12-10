import en from "../messages/en.json";
import fa from "../messages/fa.json";

export const messages = { en, fa };
export type Locale = keyof typeof messages;

export const locales: Locale[] = ["en", "fa"];
export const defaultLocale: Locale = "en";
