"""Performance budgets and CI checks."""
import json
from dataclasses import dataclass, field


@dataclass
class BudgetMetric:
    """A single performance budget metric."""
    name: str
    limit: float
    unit: str = ""
    current: float = 0.0
    warning_threshold: float = None  # Percentage of limit for warning

    @property
    def usage_pct(self) -> float:
        if self.limit == 0:
            return 0
        return (self.current / self.limit) * 100

    @property
    def status(self) -> str:
        if self.current > self.limit:
            return "exceeded"
        elif self.warning_threshold and self.usage_pct >= self.warning_threshold:
            return "warning"
        else:
            return "ok"

    @property
    def remaining(self) -> float:
        return self.limit - self.current

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "limit": self.limit,
            "unit": self.unit,
            "current": self.current,
            "usage_pct": round(self.usage_pct, 1),
            "status": self.status,
            "remaining": round(self.remaining, 2),
        }


@dataclass
class PerformanceBudget:
    """Complete performance budget."""
    name: str
    metrics: list[BudgetMetric] = field(default_factory=list)

    def add_metric(self, name: str, limit: float, unit: str = "",
                   warning_threshold: float = 80) -> None:
        """Add metric to budget."""
        self.metrics.append(BudgetMetric(
            name=name, limit=limit, unit=unit,
            warning_threshold=warning_threshold
        ))

    def update_metric(self, name: str, value: float) -> None:
        """Update metric current value."""
        for metric in self.metrics:
            if metric.name == name:
                metric.current = value
                return

    @property
    def all_passing(self) -> bool:
        return all(m.status != "exceeded" for m in self.metrics)

    @property
    def has_warnings(self) -> bool:
        return any(m.status == "warning" for m in self.metrics)

    @property
    def failed_metrics(self) -> list[BudgetMetric]:
        return [m for m in self.metrics if m.status == "exceeded"]

    @property
    def warning_metrics(self) -> list[BudgetMetric]:
        return [m for m in self.metrics if m.status == "warning"]

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "all_passing": self.all_passing,
            "has_warnings": self.has_warnings,
            "failed_metrics": [m.to_dict() for m in self.failed_metrics],
            "warning_metrics": [m.to_dict() for m in self.warning_metrics],
            "metrics": [m.to_dict() for m in self.metrics],
        }

    def to_json(self) -> str:
        """Generate JSON budget file."""
        return json.dumps({
            "name": self.name,
            "budgets": [
                {"name": m.name, "limit": m.limit, "unit": m.unit}
                for m in self.metrics
            ]
        }, indent=2)


class BudgetChecker:
    """Check performance budgets."""

    @staticmethod
    def create_default_budget() -> PerformanceBudget:
        """Create default performance budget."""
        budget = PerformanceBudget(name="default")
        
        # Core Web Vitals
        budget.add_metric("LCP", 2500, "ms")
        budget.add_metric("INP", 200, "ms")
        budget.add_metric("CLS", 0.1, "")
        
        # Supporting metrics
        budget.add_metric("FCP", 1800, "ms")
        budget.add_metric("TTFB", 800, "ms")
        budget.add_metric("TBT", 200, "ms")
        
        # Resource sizes
        budget.add_metric("JS Bundle", 200000, "bytes")  # 200KB
        budget.add_metric("CSS Bundle", 50000, "bytes")  # 50KB
        budget.add_metric("Total Page Weight", 1000000, "bytes")  # 1MB
        budget.add_metric("Image Size", 500000, "bytes")  # 500KB per image
        
        # Request counts
        budget.add_metric("JS Requests", 20, "count")
        budget.add_metric("CSS Requests", 5, "count")
        budget.add_metric("Image Requests", 30, "count")
        budget.add_metric("Total Requests", 100, "count")
        
        return budget

    @staticmethod
    def check_lighthouse_scores(scores: dict, budget: PerformanceBudget) -> list[dict]:
        """Check Lighthouse scores against budget."""
        issues = []
        
        # Map Lighthouse categories to budget metrics
        category_map = {
            "performance": "Performance Score",
            "accessibility": "Accessibility Score",
            "best-practices": "Best Practices Score",
            "seo": "SEO Score",
        }
        
        for category, score_key in category_map.items():
            score = scores.get(category, 0)
            if score < 0.9:  # 90%
                issues.append({
                    "severity": "high" if score < 0.5 else "medium",
                    "type": "lighthouse_score",
                    "issue": f"{score_key} below threshold: {score*100:.0f}%",
                    "fix": f"Improve {category} score to 90%+"
                })
        
        return issues

    @staticmethod
    def generate_ci_check_script() -> str:
        """Generate CI check script."""
        return """#!/bin/bash
# Performance budget check script

set -e

echo "🔍 Running performance budget checks..."

# Run Lighthouse CI
npx lhci autorun --config=lighthouserc.json

# Check bundle sizes
node scripts/check-bundle-size.js

# Check CWV budgets
node scripts/check-cwv-budget.js

echo "✅ Performance budget checks passed!" """

    @staticmethod
    def generate_bundle_size_check() -> str:
        """Generate bundle size check script."""
        return """// scripts/check-bundle-size.js
const fs = require('fs');
const path = require('path');

const BUDGETS = {
  js: 200 * 1024,      // 200KB
  css: 50 * 1024,      // 50KB
  total: 1000 * 1024,  // 1MB
};

function checkBundleSize(distPath) {
  let jsSize = 0, cssSize = 0, totalSize = 0;
  
  function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        walkDir(filePath);
      } else {
        const size = stat.size;
        totalSize += size;
        if (file.endsWith('.js')) jsSize += size;
        if (file.endsWith('.css')) cssSize += size;
      }
    }
  }
  
  walkDir(distPath);
  
  console.log(`JS: ${(jsSize/1024).toFixed(1)}KB / ${BUDGETS.js/1024}KB`);
  console.log(`CSS: ${(cssSize/1024).toFixed(1)}KB / ${BUDGETS.css/1024}KB`);
  console.log(`Total: ${(totalSize/1024).toFixed(1)}KB / ${BUDGETS.total/1024}KB`);
  
  const errors = [];
  if (jsSize > BUDGETS.js) errors.push(`JS bundle exceeds budget by ${(jsSize - BUDGETS.js)/1024}KB`);
  if (cssSize > BUDGETS.css) errors.push(`CSS bundle exceeds budget by ${(cssSize - BUDGETS.css)/1024}KB`);
  if (totalSize > BUDGETS.total) errors.push(`Total size exceeds budget by ${(totalSize - BUDGETS.total)/1024}KB`);
  
  if (errors.length > 0) {
    console.error('❌ Bundle size budget exceeded:');
    errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }
  
  console.log('✅ Bundle size within budget');
}

checkBundleSize(path.join(__dirname, '../dist'));"""

    @staticmethod
    def generate_cwv_budget_check() -> str:
        """Generate CWV budget check script."""
        return """// scripts/check-cwv-budget.js
const fetch = require('node-fetch');

const CWV_BUDGETS = {
  LCP: { limit: 2500, unit: 'ms' },
  INP: { limit: 200, unit: 'ms' },
  CLS: { limit: 0.1, unit: '' },
  FCP: { limit: 1800, unit: 'ms' },
  TTFB: { limit: 800, unit: 'ms' },
};

async function checkCWV(url) {
  console.log(`Checking CWV for ${url}...`);
  
  // Fetch PageSpeed Insights API
  const apiKey = process.env.PSI_API_KEY;
  const response = await fetch(
    `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}`
  );
  
  const data = await response.json();
  const audits = data.lighthouseResult.audits;
  
  const errors = [];
  const warnings = [];
  
  for (const [metric, budget] of Object.entries(CWV_BUDGETS)) {
    const auditMap = {
      LCP: 'largest-contentful-paint',
      INP: 'interaction-to-next-paint',
      CLS: 'cumulative-layout-shift',
      FCP: 'first-contentful-paint',
      TTFB: 'server-response-time',
    };
    
    const audit = audits[auditMap[metric]];
    if (!audit || audit.numericValue === undefined) continue;
    
    const value = audit.numericValue;
    const displayValue = audit.displayValue;
    
    if (value > budget.limit) {
      errors.push(`${metric}: ${displayValue} (budget: ${budget.limit}${budget.unit})`);
    } else if (value > budget.limit * 0.8) {
      warnings.push(`${metric}: ${displayValue} (approaching budget)`);
    }
  }
  
  if (errors.length > 0) {
    console.error('❌ CWV budget exceeded:');
    errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }
  
  if (warnings.length > 0) {
    console.warn('⚠️  CWV approaching budget:');
    warnings.forEach(w => console.warn(`  - ${w}`));
  }
  
  console.log('✅ CWV within budget');
}

checkCWV(process.argv[2] || 'http://localhost:3000');"""

    @staticmethod
    def generate_performance_budget_json() -> str:
        """Generate performance budget JSON file."""
        budget = BudgetChecker.create_default_budget()
        return budget.to_json()
