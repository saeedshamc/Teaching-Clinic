# جلسهٔ ۱۱۵ — Spline & No-Code Tools

## اهداف

- Spline: visual 3D editor با React export.
- No-code tools دیگر (Three.js Editor, glTF Viewer, Babylon Playground).
- چه زمانی no-code بهتر از code است.
- Decision framework برای انتخاب tool.

## پیش‌نیاز

جلسهٔ ۱۱۴ (aframe-model-viewer)، جلسهٔ ۱۱۳ (babylon-playcanvas)

## مدت

۱ ساعت

## تئوری

### Spline چیست؟

Spline یک **visual 3D editor** است که به طراحان اجازه می‌دهد 3D scenes بسازند بدون نوشتن code:

- **Drag & drop**: objects، lights، camera را بصری قرار دهید.
- **Interactions**: click، hover، scroll events بدون code.
- **Export**: React component، vanilla JS، یا iframe embed.

### Spline vs Code

| Aspect | Spline | Code (Three.js) |
|---|---|---|
| Learning curve | Low (visual) | High (programming) |
| Iteration speed | Fast (drag-drop) | Slow (code changes) |
| Customization | Limited (templates) | Unlimited |
| Performance | Good (optimized) | Best (manual tuning) |
| Collaboration | Easy (cloud-based) | Git-based |
| Cost | Subscription | Free (open source) |
| Best for | Designers, prototypes | Developers, production |

### Export Formats

| Format | Use case |
|---|---|
| React Component | Next.js/React projects |
| Vanilla JS | Static sites |
| iframe | Quick embeds, CMS |

### چه زمانی Spline؟

**✅ Use Spline:**
- Marketing landing pages
- Product demos for stakeholders
- Quick client presentations
- Teams without 3D developers

**❌ Don't use Spline:**
- Complex game mechanics
- Custom shaders/TSL
- Real-time data visualization
- Production e-commerce (performance/SEO)

### Other No-Code Tools

| Tool | Type | Best for |
|---|---|---|
| Three.js Editor | Online editor | Learning, prototyping |
| glTF Viewer | Model viewer | Inspecting models |
| Babylon Playground | Online IDE | Learning Babylon |
| model-viewer | Web component | Product viewers |

## کد مهم

```tsx
// Spline React export
import Scene from './spline-scene';

export default function Page() {
  return <Scene />;
}

// With events
<Scene
  onPointerDown={(e) => console.log('clicked')}
  onLoad={() => console.log('loaded')}
/>
```

## اشتباهات رایج

- ❌ استفاده از Spline برای production complex → customization limits.
- ❌ فرض Spline رایگان است → subscription model.
- ❌ vendor lock-in → export formats limited.
- ❌ نادیده گرفتن performance → Spline optimized ولی Three.js بهتر.
- ❌ استفاده از no-code برای learning → درک عمیق نمی‌دهید.

## Design Notes

- Spline = democratize 3D design.
- No-code = fast iteration برای non-developers.
- Code = full control برای developers.
- Hybrid = Spline for design، Three.js for production.

## جمع‌بندی

- Spline = visual 3D editor برای designers.
- Export = React/JS/iframe.
- Best for = prototypes، demos، marketing.
- Not for = complex games، custom shaders.
- No-code = tool، نه replacement.

## فاز ۸ تمام شد! 🎉

ماژول‌های ۱۰ (Physics)، ۱۱ (WebGPU)، ۱۲ (Legacy/Alternatives) کامل شدند.

## لینک‌ها

- جلسهٔ ۱۱۴ — aframe-model-viewer
- جلسهٔ ۱۱۳ — babylon-playcanvas
- جلسهٔ ۱۱۲ — three-legacy-migration
