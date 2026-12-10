export interface ShortLink {
  code: string;
  url: string;
  title: string;
  clicks: number;
  createdAt: string;
}

const ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";

export function generateCode(len = 6): string {
  return Array.from({ length: len }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join("");
}

export function isValidUrl(url: string): boolean {
  try { new URL(url); return true; } catch { return false; }
}
