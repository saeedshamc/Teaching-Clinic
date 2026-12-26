"""Image optimization: formats, compression, responsive images, lazy loading."""
import re
from dataclasses import dataclass, field


@dataclass
class ImageInfo:
    """Information about an image asset."""
    url: str
    format: str = None
    width: int = None
    height: int = None
    file_size: int = None  # bytes
    is_optimized: bool = False

    @property
    def aspect_ratio(self) -> float | None:
        if self.width and self.height:
            return self.width / self.height
        return None

    def to_dict(self) -> dict:
        return {
            "url": self.url,
            "format": self.format,
            "width": self.width,
            "height": self.height,
            "file_size": self.file_size,
            "aspect_ratio": self.aspect_ratio,
            "is_optimized": self.is_optimized,
        }


# Format comparison (approximate compression ratios vs JPEG)
FORMAT_RATIOS = {
    "jpeg": 1.0,
    "png": 1.2,  # larger
    "webp": 0.75,  # ~25% smaller
    "avif": 0.60,  # ~40% smaller
    "svg": 0.30,  # vector, much smaller for icons
    "gif": 1.5,  # animation overhead
}


class ImageOptimizer:
    """Image optimization analysis and recommendations."""

    @staticmethod
    def detect_format(url: str) -> str:
        """Detect image format from URL."""
        ext = url.split("?")[0].split(".")[-1].lower()
        format_map = {
            "jpg": "jpeg", "jpeg": "jpeg",
            "png": "png", "webp": "webp", "avif": "avif",
            "svg": "svg", "gif": "gif", "bmp": "bmp",
        }
        return format_map.get(ext, "unknown")

    @staticmethod
    def analyze_image(img: ImageInfo) -> list[dict]:
        """Analyze a single image for optimization opportunities."""
        issues = []
        fmt = img.format or ImageOptimizer.detect_format(img.url)

        # Check format
        if fmt in ["jpeg", "png", "gif"]:
            issues.append({
                "severity": "high",
                "type": "old_format",
                "issue": f"Using {fmt} — consider WebP or AVIF",
                "recommendation": "Convert to WebP (~25% smaller) or AVIF (~40% smaller)",
                "estimated_savings": f"{int((1 - FORMAT_RATIOS.get('webp', 0.75)) * 100)}% with WebP"
            })

        # Check file size
        if img.file_size:
            size_kb = img.file_size / 1024
            if size_kb > 500:
                issues.append({
                    "severity": "high",
                    "type": "large_file",
                    "issue": f"Image is {size_kb:.0f}KB — too large",
                    "recommendation": "Compress image, reduce dimensions, use modern format"
                })
            elif size_kb > 200:
                issues.append({
                    "severity": "medium",
                    "type": "medium_file",
                    "issue": f"Image is {size_kb:.0f}KB",
                    "recommendation": "Consider further compression"
                })

        # Check dimensions
        if img.width and img.height:
            if img.width > 2000 or img.height > 2000:
                issues.append({
                    "severity": "medium",
                    "type": "large_dimensions",
                    "issue": f"Image is {img.width}x{img.height} — may be oversized",
                    "recommendation": "Resize to actual display size"
                })

        # Check if SVG should be used for icons
        if fmt == "png" and img.file_size and img.file_size < 10000:
            issues.append({
                "severity": "low",
                "type": "could_be_svg",
                "issue": "Small PNG might be better as SVG",
                "recommendation": "Convert to SVG for scalability and smaller size"
            })

        return issues

    @staticmethod
    def generate_srcset(image_widths: list[int], base_url: str,
                        formats: list[str] = None) -> str:
        """Generate srcset attribute for responsive images."""
        formats = formats or ["webp"]
        srcset_parts = []
        for width in sorted(image_widths):
            url = f"{base_url}-{width}w.{formats[0]}"
            srcset_parts.append(f"{url} {width}w")
        return ", ".join(srcset_parts)

    @staticmethod
    def generate_sizes(breakpoints: list[dict]) -> str:
        """Generate sizes attribute for responsive images."""
        parts = []
        for bp in sorted(breakpoints, key=lambda x: x["min_width"], reverse=True):
            parts.append(f"(min-width: {bp['min_width']}px) {bp['size']}")
        parts.append(breakpoints[-1]["size"] if breakpoints else "100vw")
        return ", ".join(parts)

    @staticmethod
    def should_lazy_load(position: int, is_lcp: bool = False,
                         viewport_height: int = 800) -> bool:
        """Determine if image should use lazy loading."""
        if is_lcp:
            return False
        if position < 3:
            return False
        return True

    @staticmethod
    def estimate_savings(original_size: int, target_format: str) -> dict:
        """Estimate size savings from format conversion."""
        ratio = FORMAT_RATIOS.get(target_format, 1.0)
        new_size = int(original_size * ratio)
        return {
            "original_size": original_size,
            "target_format": target_format,
            "estimated_size": new_size,
            "savings_bytes": original_size - new_size,
            "savings_pct": round((1 - ratio) * 100, 1)
        }


class ResponsiveImageGenerator:
    """Generate responsive image HTML."""

    @staticmethod
    def generate_picture_element(base_url: str, alt: str,
                                 widths: list[int] = None,
                                 formats: list[str] = None,
                                 sizes: str = "100vw",
                                 loading: str = "lazy",
                                 fetchpriority: str = None) -> str:
        """Generate <picture> element with srcset."""
        widths = widths or [320, 640, 960, 1280, 1600]
        formats = formats or ["avif", "webp"]

        sources = []
        for fmt in formats:
            srcset = ImageOptimizer.generate_srcset(widths, base_url, [fmt])
            sources.append(f'  <source srcset="{srcset}" type="image/{fmt}">')

        # Fallback srcset (JPEG)
        fallback_srcset = ImageOptimizer.generate_srcset(widths, base_url, ["jpeg"])

        img_attrs = [f'src="{base_url}-960w.jpeg"', f'srcset="{fallback_srcset}"',
                     f'sizes="{sizes}"', f'alt="{alt}"']
        if loading:
            img_attrs.append(f'loading="{loading}"')
        if fetchpriority:
            img_attrs.append(f'fetchpriority="{fetchpriority}"')

        img_tag = "<img " + " ".join(img_attrs) + ">"
        source_tags = "\n".join(sources)
        return f"<picture>\n{source_tags}\n  {img_tag}\n</picture>"


class ImageAnalyzer:
    """Analyze images in HTML."""

    @staticmethod
    def extract_images(html: str) -> list[ImageInfo]:
        """Extract image information from HTML."""
        images = []
        img_pattern = r'<img[^>]+src=["\']([^"\']+)["\'][^>]*>'

        for match in re.findall(img_pattern, html, re.IGNORECASE):
            img_tag = re.search(rf'<img[^>]+src=["\']{re.escape(match)}["\'][^>]*>', html, re.IGNORECASE)
            if img_tag:
                tag = img_tag.group(0)
                width_match = re.search(r'width=["\']?(\d+)', tag)
                height_match = re.search(r'height=["\']?(\d+)', tag)
                loading_match = re.search(r'loading=["\']?(\w+)', tag)

                images.append(ImageInfo(
                    url=match,
                    format=ImageOptimizer.detect_format(match),
                    width=int(width_match.group(1)) if width_match else None,
                    height=int(height_match.group(1)) if height_match else None,
                    is_optimized=loading_match and loading_match.group(1) == "lazy"
                ))

        return images

    @staticmethod
    def analyze_page(html: str) -> dict:
        """Analyze all images on a page."""
        images = ImageAnalyzer.extract_images(html)
        all_issues = []
        total_size = 0

        for img in images:
            issues = ImageOptimizer.analyze_image(img)
            all_issues.extend(issues)

        return {
            "total_images": len(images),
            "images": [img.to_dict() for img in images],
            "issues": all_issues,
            "issue_count": len(all_issues),
        }
