// لایهٔ امنیتی مشترک برای IPC
const ALLOWED_ORIGINS = ["file://", "app://"];
const auditLog = [];
const rateMap = new Map();

function checkSender(event) {
  const url = event.senderFrame?.url || "";
  const ok = ALLOWED_ORIGINS.some(p => url.startsWith(p));
  audit("sender-check", { url, ok, senderId: event.sender?.id });
  if (!ok) throw new Error(`Forbidden origin: ${url}`);
}

function rateLimit(senderId, max = 30, windowMs = 10000) {
  const now = Date.now();
  const hits = (rateMap.get(senderId) || []).filter(t => now - t < windowMs);
  if (hits.length >= max) {
    audit("rate-limit", { senderId, hits: hits.length });
    throw new Error("Rate limit exceeded");
  }
  hits.push(now);
  rateMap.set(senderId, hits);
}

function audit(action, details) {
  const entry = { ts: Date.now(), action, ...details };
  auditLog.push(entry);
  if (auditLog.length > 1000) auditLog.shift();
  console.log("[audit]", entry);
}

function getAuditLog() { return auditLog.slice(-50); }

function validateString(value, name, maxLen = 1000) {
  if (typeof value !== "string" || !value.trim()) throw new Error(`${name}: required`);
  if (value.length > maxLen) throw new Error(`${name}: too long`);
  return value.trim();
}

module.exports = { checkSender, rateLimit, audit, getAuditLog, validateString };
