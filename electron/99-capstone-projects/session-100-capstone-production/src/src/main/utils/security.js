// Rate limiting and audit logging for IPC
const rateLimits = new Map();
const auditLog = [];
const MAX_AUDIT = 1000;

function rateLimit(senderId, action, maxPerMinute = 60) {
  const key = `${senderId}:${action}`;
  const now = Date.now();
  const window = 60000; // 1 minute

  if (!rateLimits.has(key)) {
    rateLimits.set(key, { count: 0, resetAt: now + window });
  }

  const limit = rateLimits.get(key);
  if (now > limit.resetAt) {
    limit.count = 0;
    limit.resetAt = now + window;
  }

  limit.count++;
  if (limit.count > maxPerMinute) {
    throw new Error(`Rate limit exceeded for ${action}`);
  }
}

function logAudit(senderId, action, target) {
  auditLog.push({
    timestamp: new Date().toISOString(),
    senderId,
    action,
    target,
  });
  if (auditLog.length > MAX_AUDIT) auditLog.shift();
}

function getAuditLog() {
  return [...auditLog];
}

module.exports = { rateLimit, auditLog: logAudit, getAuditLog };
