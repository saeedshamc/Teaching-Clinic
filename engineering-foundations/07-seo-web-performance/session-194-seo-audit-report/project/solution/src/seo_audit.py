"""Comprehensive SEO audit report generator."""
import json
import re
from dataclasses import dataclass, field
from datetime import datetime


@dataclass
class AuditFinding:
    """A single audit finding."""
    category: str  # technical, onpage, content, performance, accessibility, structured_data
    severity: str  # critical, high, medium, low, info
    title: str
    description: str
    impact: str = ""  # SEO impact description
    fix: str = ""
    evidence: str = ""
    page: str = ""

    def to_dict(self) -> dict:
        return {
            "category": self.category,
            "severity": self.severity,
            "title": self.title,
            "description": self.description,
            "impact": self.impact,
            "fix": self.fix,
            "evidence": self.evidence,
            "page": self.page,
        }


@dataclass
class AuditScore:
    """Score for an audit category."""
    category: str
    score: int  # 0-100
    max_score: int = 100
    findings: list[AuditFinding] = field(default_factory=list)

    @property
    def grade(self) -> str:
        if self.score >= 90:
            return "A"
        elif self.score >= 80:
            return "B"
        elif self.score >= 70:
            return "C"
        elif self.score >= 60:
            return "D"
        else:
            return "F"

    def to_dict(self) -> dict:
        return {
            "category": self.category,
            "score": self.score,
            "grade": self.grade,
            "findings_count": len(self.findings),
            "critical": sum(1 for f in self.findings if f.severity == "critical"),
            "high": sum(1 for f in self.findings if f.severity == "high"),
            "medium": sum(1 for f in self.findings if f.severity == "medium"),
            "low": sum(1 for f in self.findings if f.severity == "low"),
        }


@dataclass
class SEOAuditReport:
    """Complete SEO audit report."""
    url: str
    audit_date: str
    scores: dict = field(default_factory=dict)  # category -> AuditScore
    summary: dict = field(default_factory=dict)
    recommendations: list[str] = field(default_factory=list)

    @property
    def overall_score(self) -> int:
        if not self.scores:
            return 0
        return sum(s.score for s in self.scores.values()) // len(self.scores)

    @property
    def overall_grade(self) -> str:
        score = self.overall_score
        if score >= 90:
            return "A"
        elif score >= 80:
            return "B"
        elif score >= 70:
            return "C"
        elif score >= 60:
            return "D"
        else:
            return "F"

    def to_dict(self) -> dict:
        return {
            "url": self.url,
            "audit_date": self.audit_date,
            "overall_score": self.overall_score,
            "overall_grade": self.overall_grade,
            "scores": {k: v.to_dict() for k, v in self.scores.items()},
            "summary": self.summary,
            "recommendations": self.recommendations,
        }

    def to_json(self) -> str:
        return json.dumps(self.to_dict(), indent=2, ensure_ascii=False)

    def to_html(self) -> str:
        """Generate HTML report."""
        html = f"""<!DOCTYPE html>
<html>
<head>
    <title>SEO Audit Report - {self.url}</title>
    <style>
        body {{ font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; }}
        h1 {{ color: #333; }}
        .score {{ font-size: 48px; font-weight: bold; }}
        .grade {{ font-size: 24px; color: #666; }}
        .category {{ margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }}
        .finding {{ margin: 10px 0; padding: 10px; background: #f9f9f9; border-left: 4px solid #ccc; }}
        .critical {{ border-left-color: #d32f2f; }}
        .high {{ border-left-color: #f57c00; }}
        .medium {{ border-left-color: #fbc02d; }}
        .low {{ border-left-color: #388e3c; }}
        .info {{ border-left-color: #1976d2; }}
    </style>
</head>
<body>
    <h1>SEO Audit Report</h1>
    <p><strong>URL:</strong> {self.url}</p>
    <p><strong>Date:</strong> {self.audit_date}</p>
    <div class="score">{self.overall_score}</div>
    <div class="grade">Grade: {self.overall_grade}</div>
    
    <h2>Category Scores</h2>
"""
        for cat, score in self.scores.items():
            html += f"""
    <div class="category">
        <h3>{cat.replace('_', ' ').title()}</h3>
        <div>Score: {score.score}/100 (Grade: {score.grade})</div>
        <div>Findings: {len(score.findings)}</div>
"""
            for finding in score.findings[:5]:  # Show top 5
                html += f"""
        <div class="finding {finding.severity}">
            <strong>[{finding.severity.upper()}]</strong> {finding.title}
            <p>{finding.description}</p>
            {f'<p><strong>Fix:</strong> {finding.fix}</p>' if finding.fix else ''}
        </div>
"""
            if len(score.findings) > 5:
                html += f"        <p>... and {len(score.findings) - 5} more findings</p>"
            html += "    </div>\n"
        
        html += """
    <h2>Recommendations</h2>
    <ol>
"""
        for rec in self.recommendations:
            html += f"        <li>{rec}</li>\n"
        html += """    </ol>
</body>
</html>"""
        return html


class SEOAuditor:
    """Comprehensive SEO auditor."""

    @staticmethod
    def audit_technical_seo(html: str, headers: dict = None) -> AuditScore:
        """Audit technical SEO."""
        findings = []
        score = 100
        
        # Check robots.txt
        if "robots" not in headers or headers.get("robots", "").lower() == "noindex":
            findings.append(AuditFinding(
                category="technical",
                severity="critical",
                title="Page blocked from indexing",
                description="Page has noindex or is blocked by robots.txt",
                impact="Page won't appear in search results",
                fix="Remove noindex or fix robots.txt"
            ))
            score -= 30
        
        # Check canonical
        if 'rel="canonical"' not in html:
            findings.append(AuditFinding(
                category="technical",
                severity="medium",
                title="Missing canonical tag",
                description="No canonical URL specified",
                impact="May cause duplicate content issues",
                fix="Add <link rel=\"canonical\" href=\"...\">"
            ))
            score -= 10
        
        # Check HTTPS
        if headers and "https" not in str(headers.get("x-forwarded-proto", "")):
            findings.append(AuditFinding(
                category="technical",
                severity="high",
                title="Not using HTTPS",
                description="Page not served over HTTPS",
                impact="Security warning, ranking penalty",
                fix="Enable HTTPS with valid SSL certificate"
            ))
            score -= 20
        
        # Check redirects
        if headers and headers.get("status") in [301, 302]:
            findings.append(AuditFinding(
                category="technical",
                severity="info",
                title="Page redirects",
                description=f"Page returns {headers.get('status')} redirect",
                impact="Redirect chains may dilute link equity",
                fix="Update internal links to point directly"
            ))
        
        return AuditScore(category="technical_seo", score=max(0, score), findings=findings)

    @staticmethod
    def audit_onpage_seo(html: str) -> AuditScore:
        """Audit on-page SEO."""
        findings = []
        score = 100
        
        # Check title
        title_match = re.search(r'<title[^>]*>(.*?)</title>', html, re.IGNORECASE | re.DOTALL)
        if not title_match:
            findings.append(AuditFinding(
                category="onpage",
                severity="critical",
                title="Missing title tag",
                description="Page has no <title> tag",
                impact="No title in search results",
                fix="Add descriptive <title> tag"
            ))
            score -= 30
        elif len(title_match.group(1).strip()) < 30:
            findings.append(AuditFinding(
                category="onpage",
                severity="medium",
                title="Title too short",
                description=f"Title is {len(title_match.group(1).strip())} characters",
                impact="May not be descriptive enough",
                fix="Use 50-60 characters for optimal display"
            ))
            score -= 10
        
        # Check meta description
        desc_match = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']+)["\']', html, re.IGNORECASE)
        if not desc_match:
            findings.append(AuditFinding(
                category="onpage",
                severity="high",
                title="Missing meta description",
                description="No meta description tag",
                impact="Google may generate snippet automatically",
                fix="Add meta description (150-160 characters)"
            ))
            score -= 15
        
        # Check H1
        h1_matches = re.findall(r'<h1[^>]*>(.*?)</h1>', html, re.IGNORECASE | re.DOTALL)
        if not h1_matches:
            findings.append(AuditFinding(
                category="onpage",
                severity="high",
                title="Missing H1 tag",
                description="No H1 heading found",
                impact="Poor content structure",
                fix="Add one H1 per page"
            ))
            score -= 15
        elif len(h1_matches) > 1:
            findings.append(AuditFinding(
                category="onpage",
                severity="medium",
                title="Multiple H1 tags",
                description=f"Found {len(h1_matches)} H1 tags",
                impact="Confusing content structure",
                fix="Use only one H1 per page"
            ))
            score -= 10
        
        # Check images alt
        img_pattern = r'<img[^>]+src=["\']([^"\']+)["\'][^>]*>'
        img_count = len(re.findall(img_pattern, html, re.IGNORECASE))
        img_no_alt = 0
        for match in re.findall(img_pattern, html, re.IGNORECASE):
            img_tag = re.search(rf'<img[^>]+src=["\']{re.escape(match)}["\'][^>]*>', html, re.IGNORECASE)
            if img_tag and 'alt=' not in img_tag.group(0):
                img_no_alt += 1
        
        if img_no_alt > 0:
            findings.append(AuditFinding(
                category="onpage",
                severity="medium",
                title="Images missing alt text",
                description=f"{img_no_alt} of {img_count} images missing alt",
                impact="Poor accessibility, lost image SEO",
                fix="Add descriptive alt text to all images"
            ))
            score -= min(20, img_no_alt * 5)
        
        return AuditScore(category="onpage_seo", score=max(0, score), findings=findings)

    @staticmethod
    def audit_performance(html: str, metrics: dict = None) -> AuditScore:
        """Audit performance."""
        findings = []
        score = 100
        metrics = metrics or {}
        
        # Check LCP
        lcp = metrics.get("lcp", 0)
        if lcp > 4000:
            findings.append(AuditFinding(
                category="performance",
                severity="critical",
                title="Poor LCP",
                description=f"LCP is {lcp}ms (should be ≤2500ms)",
                impact="Poor user experience, ranking penalty",
                fix="Optimize LCP image, reduce TTFB"
            ))
            score -= 25
        elif lcp > 2500:
            findings.append(AuditFinding(
                category="performance",
                severity="medium",
                title="LCP needs improvement",
                description=f"LCP is {lcp}ms (target ≤2500ms)",
                impact="May affect rankings",
                fix="Preload LCP image, optimize server"
            ))
            score -= 10
        
        # Check CLS
        cls = metrics.get("cls", 0)
        if cls > 0.25:
            findings.append(AuditFinding(
                category="performance",
                severity="high",
                title="Poor CLS",
                description=f"CLS is {cls} (should be ≤0.1)",
                impact="Layout shifts hurt UX",
                fix="Add dimensions to images, reserve space"
            ))
            score -= 20
        elif cls > 0.1:
            findings.append(AuditFinding(
                category="performance",
                severity="medium",
                title="CLS needs improvement",
                description=f"CLS is {cls} (target ≤0.1)",
                impact="May affect rankings",
                fix="Fix layout shift causes"
            ))
            score -= 10
        
        # Check INP
        inp = metrics.get("inp", 0)
        if inp > 500:
            findings.append(AuditFinding(
                category="performance",
                severity="high",
                title="Poor INP",
                description=f"INP is {inp}ms (should be ≤200ms)",
                impact="Poor interactivity",
                fix="Break long tasks, optimize JS"
            ))
            score -= 20
        elif inp > 200:
            findings.append(AuditFinding(
                category="performance",
                severity="medium",
                title="INP needs improvement",
                description=f"INP is {inp}ms (target ≤200ms)",
                impact="May affect rankings",
                fix="Optimize event handlers"
            ))
            score -= 10
        
        return AuditScore(category="performance", score=max(0, score), findings=findings)

    @staticmethod
    def audit_accessibility(html: str) -> AuditScore:
        """Audit accessibility."""
        findings = []
        score = 100
        
        # Check images alt
        img_pattern = r'<img[^>]+src=["\']([^"\']+)["\'][^>]*>'
        img_no_alt = 0
        for match in re.findall(img_pattern, html, re.IGNORECASE):
            img_tag = re.search(rf'<img[^>]+src=["\']{re.escape(match)}["\'][^>]*>', html, re.IGNORECASE)
            if img_tag and 'alt=' not in img_tag.group(0):
                img_no_alt += 1
        
        if img_no_alt > 0:
            findings.append(AuditFinding(
                category="accessibility",
                severity="high",
                title="Images missing alt text",
                description=f"{img_no_alt} images missing alt",
                impact="WCAG violation, poor accessibility",
                fix="Add alt text to all images"
            ))
            score -= min(30, img_no_alt * 10)
        
        # Check form labels
        input_pattern = r'<input[^>]+type=["\'](?!hidden|submit|button|reset)[^>]*>'
        inputs_no_label = 0
        for match in re.findall(input_pattern, html, re.IGNORECASE):
            if 'aria-label' not in match and 'aria-labelledby' not in match:
                inputs_no_label += 1
        
        if inputs_no_label > 0:
            findings.append(AuditFinding(
                category="accessibility",
                severity="medium",
                title="Form inputs missing labels",
                description=f"{inputs_no_label} inputs missing labels",
                impact="WCAG violation",
                fix="Add labels or aria-label"
            ))
            score -= min(20, inputs_no_label * 5)
        
        # Check heading structure
        h1_count = len(re.findall(r'<h1[^>]*>', html, re.IGNORECASE))
        if h1_count == 0:
            findings.append(AuditFinding(
                category="accessibility",
                severity="medium",
                title="No H1 heading",
                description="Page missing H1",
                impact="Poor structure",
                fix="Add one H1 per page"
            ))
            score -= 10
        elif h1_count > 1:
            findings.append(AuditFinding(
                category="accessibility",
                severity="low",
                title="Multiple H1 headings",
                description=f"Found {h1_count} H1 tags",
                impact="Confusing structure",
                fix="Use only one H1"
            ))
            score -= 5
        
        return AuditScore(category="accessibility", score=max(0, score), findings=findings)

    @staticmethod
    def audit_structured_data(html: str) -> AuditScore:
        """Audit structured data."""
        findings = []
        score = 100
        
        # Check for JSON-LD
        if 'application/ld+json' not in html:
            findings.append(AuditFinding(
                category="structured_data",
                severity="medium",
                title="No structured data",
                description="No JSON-LD structured data found",
                impact="Missing rich result opportunities",
                fix="Add schema.org markup"
            ))
            score -= 20
        else:
            # Check for common schema types
            has_article = '"@type":"Article"' in html or '"@type": "Article"' in html
            has_product = '"@type":"Product"' in html or '"@type": "Product"' in html
            has_breadcrumb = '"@type":"BreadcrumbList"' in html or '"@type": "BreadcrumbList"' in html
            
            if not has_article and not has_product and not has_breadcrumb:
                findings.append(AuditFinding(
                    category="structured_data",
                    severity="low",
                    title="Limited schema types",
                    description="Only basic schema types found",
                    impact="Missing rich result opportunities",
                    fix="Add relevant schema types (Article, Product, FAQ, etc.)"
                ))
                score -= 10
        
        return AuditScore(category="structured_data", score=max(0, score), findings=findings)

    @staticmethod
    def generate_report(url: str, html: str, headers: dict = None,
                        metrics: dict = None) -> SEOAuditReport:
        """Generate complete SEO audit report."""
        audit_date = datetime.now().isoformat()
        
        scores = {}
        scores["technical_seo"] = SEOAuditor.audit_technical_seo(html, headers)
        scores["onpage_seo"] = SEOAuditor.audit_onpage_seo(html)
        scores["performance"] = SEOAuditor.audit_performance(html, metrics)
        scores["accessibility"] = SEOAuditor.audit_accessibility(html)
        scores["structured_data"] = SEOAuditor.audit_structured_data(html)
        
        # Collect all findings
        all_findings = []
        for score in scores.values():
            all_findings.extend(score.findings)
        
        # Sort by severity
        severity_order = {"critical": 0, "high": 1, "medium": 2, "low": 3, "info": 4}
        all_findings.sort(key=lambda f: severity_order.get(f.severity, 5))
        
        # Generate recommendations
        recommendations = []
        critical_count = sum(1 for f in all_findings if f.severity == "critical")
        high_count = sum(1 for f in all_findings if f.severity == "high")
        
        if critical_count > 0:
            recommendations.append(f"Fix {critical_count} critical issues immediately")
        if high_count > 0:
            recommendations.append(f"Address {high_count} high-priority issues")
        
        # Category-specific recommendations
        for cat, score in scores.items():
            if score.score < 70:
                recommendations.append(f"Improve {cat.replace('_', ' ')} (score: {score.score}/100)")
        
        report = SEOAuditReport(
            url=url,
            audit_date=audit_date,
            scores=scores,
            summary={
                "total_findings": len(all_findings),
                "critical": critical_count,
                "high": high_count,
                "medium": sum(1 for f in all_findings if f.severity == "medium"),
                "low": sum(1 for f in all_findings if f.severity == "low"),
            },
            recommendations=recommendations[:10],  # Top 10
        )
        
        return report
