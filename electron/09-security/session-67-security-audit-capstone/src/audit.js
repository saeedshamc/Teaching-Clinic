// Automated security audit for Electron apps.
// Scans source files for common security anti-patterns.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");

const findings = [];

function add(severity, rule, file, line, message) {
  findings.push({ severity, rule, file: path.relative(ROOT, file), line, message });
}

function scanFile(filePath) {
  // Skip the scanner itself — its regex patterns and messages contain
  // the very strings it looks for.
  if (path.basename(filePath) === "audit.js") return;
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split("\n");
  const rel = path.relative(ROOT, filePath);

  lines.forEach((line, i) => {
    const ln = i + 1;

    // nodeIntegration: true
    if (/nodeIntegration\s*:\s*true/.test(line)) {
      add("CRITICAL", "node-integration", filePath, ln, "nodeIntegration: true — RCE risk");
    }

    // contextIsolation: false
    if (/contextIsolation\s*:\s*false/.test(line)) {
      add("CRITICAL", "context-isolation", filePath, ln, "contextIsolation: false — XSS to RCE");
    }

    // sandbox: false
    if (/sandbox\s*:\s*false/.test(line)) {
      add("HIGH", "sandbox", filePath, ln, "sandbox: false — process not OS-sandboxed");
    }

    // webSecurity: false
    if (/webSecurity\s*:\s*false/.test(line)) {
      add("HIGH", "web-security", filePath, ln, "webSecurity: false — same-origin bypassed");
    }

    // allowRunningInsecureContent: true
    if (/allowRunningInsecureContent\s*:\s*true/.test(line)) {
      add("HIGH", "insecure-content", filePath, ln, "allowRunningInsecureContent: true");
    }

    // webview tag
    if (/<webview[\s>]/.test(line)) {
      add("HIGH", "webview", filePath, ln, "<webview> tag — deprecated and insecure");
    }

    // remote module (removed in modern Electron)
    if (/@electron\/remote|require\(['"]remote['"]\)/.test(line)) {
      add("CRITICAL", "remote-module", filePath, ln, "remote module — removed, use ipcRenderer");
    }

    // loadURL with http://
    if (/loadURL\s*\(\s*['"]http:\/\//.test(line)) {
      add("MEDIUM", "insecure-url", filePath, ln, "loadURL with http:// — use https://");
    }

    // Missing CSP in HTML files
    if (filePath.endsWith(".html") && !content.includes("Content-Security-Policy")) {
      add("MEDIUM", "missing-csp", filePath, 1, "No Content-Security-Policy meta tag");
    }

    // eval / new Function
    if (/\beval\s*\(|new\s+Function\s*\(/.test(line) && !line.includes("// audit-ignore")) {
      add("MEDIUM", "eval", filePath, ln, "eval/new Function — potential code injection");
    }

    // child_process with shell: true
    if (/shell\s*:\s*true/.test(line) && /exec|spawn/.test(line)) {
      add("HIGH", "shell-true", filePath, ln, "child_process with shell: true — command injection risk");
    }
  });
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== "node_modules") {
      walk(full);
    } else if (/\.(js|ts|html)$/.test(entry.name)) {
      scanFile(full);
    }
  }
}

if (fs.existsSync(SRC)) walk(SRC);

// Also check root-level JS files
for (const f of fs.readdirSync(ROOT)) {
  if (f.endsWith(".js")) scanFile(path.join(ROOT, f));
}

// Report
const severityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
findings.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

const counts = findings.reduce((acc, f) => {
  acc[f.severity] = (acc[f.severity] || 0) + 1;
  return acc;
}, {});

console.log("=== Electron Security Audit ===\n");
console.log(`Total findings: ${findings.length}`);
console.log(`  CRITICAL: ${counts.CRITICAL || 0}`);
console.log(`  HIGH:     ${counts.HIGH || 0}`);
console.log(`  MEDIUM:   ${counts.MEDIUM || 0}`);
console.log(`  LOW:      ${counts.LOW || 0}`);

if (findings.length) {
  console.log("\n=== Findings ===\n");
  for (const f of findings) {
    console.log(`[${f.severity}] ${f.rule} — ${f.file}:${f.line}`);
    console.log(`  ${f.message}`);
  }
}

// Exit code based on severity
const critical = counts.CRITICAL || 0;
const high = counts.HIGH || 0;
if (critical > 0) {
  console.log("\n❌ FAIL: Critical findings must be fixed before release.");
  process.exit(1);
} else if (high > 0) {
  console.log("\n⚠️  WARNING: High findings should be addressed.");
  process.exit(0);
} else {
  console.log("\n✅ PASS: No critical or high findings.");
}
