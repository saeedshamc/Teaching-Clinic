# جلسهٔ ۱۲۰ — Loading, Mobile & Visual System

## اهداف

- Loading UX (spinner, progress bar, skeleton).
- Mobile-first interaction (touch targets, breakpoints).
- Coherent visual system (design tokens).

## پیش‌نیاز

جلسهٔ ۱۱۹ (hybrid-html-3d)

## مدت

۱ ساعت

## تئوری

### Loading UX

| State | Duration | UI | Use case |
|---|---|---|---|
| Fast | <500ms | Spinner | Small assets |
| Slow | 500ms-2s | Progress bar | Models, textures |
| Critical | >2s | Percentage + skeleton | Full scene |

**Min display time**: از flash loading جلوگیری می‌کند — حتی اگر load سریع باشد، حداقل ۲۰۰-۱۰۰۰ms نشان بدهید.

### Mobile-First Interaction

| Aspect | Recommendation |
|---|---|
| Touch target | 44×44px minimum |
| Spacing | 8px between targets |
| Viewport | <768px = mobile |
| Breakpoints | mobile(0), tablet(768), desktop(1024), wide(1440) |

### Visual System Tokens

**Colors:**
- Primary: #2563eb (blue)
- Secondary: #1e40af (dark blue)
- Accent: #f59e0b (amber)
- Background: #0f172a (dark)
- Surface: #1e293b (slate)
- Text: #f8fafc (white)
- Text muted: #94a3b8 (gray)

**Spacing:** 4px base — xs(4), sm(8), md(16), lg(24), xl(32)

**Typography:** Inter, system-ui — xs(12), sm(14), md(16), lg(20), xl(24)

**Border radius:** sm(4), md(8), lg(16)

**Shadows:** sm, md, lg — consistent elevation.

### Coherent Visual System

Checklist:
- ✅ Color palette consistent (max 3 primary + accents)
- ✅ Typography scale consistent (modular)
- ✅ Spacing system consistent (4px/8px base)
- ✅ Border radius consistent (2-3 values)
- ✅ Shadow system consistent (3 levels)
- ✅ Icon style consistent
- ✅ Animation timing consistent (200-300ms)
- ✅ Loading states consistent
- ✅ Error states consistent
- ✅ Focus states consistent

## کد مهم

```ts
// Loading progress with min time
const loader = new LoadingProgress(500);
loader.start();
// ... load assets
loader.update(100);
if (loader.canComplete()) hideLoader();

// Touch target check
if (isAccessibleTouchTarget(buttonWidth, buttonHeight)) {
  // OK
} else {
  // Increase size
}

// Get breakpoint
const bp = getBreakpoint(window.innerWidth);
// 'mobile' | 'tablet' | 'desktop' | 'wide'
```

## اشتباهات رایج

- ❌ Loading flash → no min display time.
- ❌ Touch targets too small → accessibility fail.
- ❌ Inconsistent spacing → visual chaos.
- ❌ Too many colors → unprofessional.
- ❌ No mobile-first → desktop-only design.

## Design Notes

- Loading = first impression.
- Mobile = majority of users.
- Visual system = consistency = trust.
- Tokens = single source of truth.
- Accessibility = legal + ethical.

## جمع‌بندی

- Loading UX = perceived performance.
- Mobile-first = design for smallest screen.
- Touch targets = 44px minimum.
- Visual system = tokens for consistency.
- Checklist = verify before ship.

## فاز ۹ — Design/UX تمام شد! ✅

ماژول ۱۳ (Design & UX) کامل شد. ادامه با ماژول ۱۴ (Performance).

## لینک‌ها

- جلسهٔ ۱۱۹ — hybrid-html-3d
- جلسهٔ ۱۱۸ — typography-and-3d
- جلسهٔ ۱۱۷ — lighting-mood-color
