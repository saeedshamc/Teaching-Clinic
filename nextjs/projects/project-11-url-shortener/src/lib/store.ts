// store در حافظه — در production از DB استفاده کنید
const store = new Map<string, { url: string; clicks: number }>();
const CHARS = "abcdefghjkmnpqrstuvwxyz23456789";

export function generateCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) code += CHARS[Math.floor(Math.random() * CHARS.length)];
  return code;
}

export function saveLink(code: string, url: string) {
  store.set(code, { url, clicks: 0 });
}

export function getLink(code: string) {
  const link = store.get(code);
  if (link) link.clicks++;
  return link;
}

export function allLinks() {
  return [...store.entries()].map(([code, v]) => ({ code, ...v }));
}
