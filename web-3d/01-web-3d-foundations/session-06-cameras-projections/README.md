# جلسهٔ ۶ — دوربین‌ها و Projectionها

## اهداف یادگیری
- تفاوت perspective و orthographic projection
- Projection matrix و math آن
- View matrix (lookAt) و Model-View-Projection (MVP)
- Frustum و near/far plane
- چرا FOV و aspect ratio مهم‌اند

## پیش‌نیازها
- جلسهٔ ۵ (rendering pipeline)

## مدت پیشنهادی
۱.۵ ساعت

## تئوری

### دو نوع projection

| نوع | وقتی استفاده می‌شود | ویژگی |
|---|---|---|
| **Perspective** | اکثر صحنه‌های واقعی | objectهای دور کوچک‌تر به نظر می‌رسند، parallel lines در horizon converge می‌شوند |
| **Orthographic** | CAD، architectural، 2.5D games | بدون convergence، objectها در هر فاصله‌ای هم‌اندازه می‌مانند |

### Perspective Projection Matrix

```glsl
// OpenGL convention (column-major)
[ f/aspect  0    0              0 ]
[ 0         f    0              0 ]
[ 0         0   (far+near)/(near-far)  2*far*near/(near-far) ]
[ 0         0   -1             0 ]
```

- `f = cot(fov/2)` — field of view
- `aspect = width/height`
- `near`, `far` — clip planes

### Orthographic Projection Matrix

ساده‌تر: فقط scaling و translation، بدون perspective divide.

### View Matrix (lookAt)

Camera basis vectors:
- `forward = normalize(target - eye)`
- `right = normalize(cross(forward, up))`
- `trueUp = cross(right, forward)`

View matrix این basis را به world می‌برد و eye را به origin.

### MVP Matrix

```
MVP = Projection × View × Model
vertex_clip = MVP × vertex_world
vertex_ndc = vertex_clip.xyz / vertex_clip.w
```

## walkthrough کد

`src/camera.ts`:
- `perspectiveMatrix()` — OpenGL-style projection
- `orthographicMatrix()` — ortho projection
- `projectToNDC()` — clip → divide → NDC + inside test
- `lookAtMatrix()` — view matrix از eye/target/up
- `multiplyMat4()` — matrix multiplication
- `frustumPlanes()` — frustum برای culling

## چیزی که باید ببینی

- با `fov=60, aspect=1.5, near=0.1, far=100` یک point در `(0,0,-5)` به NDC `(0,0,~0.9)` می‌رود
- Orthographic: point در `(0,0,-5)` و `(0,0,-10)` هر دو در NDC center هستند (بدون depth scaling)
- اگر `far` خیلی نزدیک باشد، depth precision افت می‌کند (z-fighting)

## «چه چیزی خراب می‌شود»

- **Objectها clip می‌شوند** — near/far range خیلی کوچک یا object بیرون frustum
- **Distortion در لبه‌ها** — aspect ratio اشتباه (canvas resize نشده)
- **Z-fighting** — near/far خیلی نزدیک یا خیلی دور → depth precision
- **Camera داخل object** — near plane object را clip می‌کند

## بهترین Practices و Checklist

- [ ] `near` را تا جای ممکن بزرگ نگه دار (مثلاً 0.1 برای pهمکاری، نه 0.001)
- [ ] `far` را تا جای ممکن کوچک (مثلاً 100 برای indoor، نه 10000)
- [ ] aspect ratio را با resize آپدیت کن
- [ ] FOV 45-60 برای natural look (نه 90 مگر fisheye)
- [ ] برای UI/2D از OrthographicCamera استفاده کن

## خلاصه

Projection matrix world→clip→NDC را تبدیل می‌کند. Perspective برای realism، orthographic برای technical. MVP = P × V × M. near/far برای depth precision حیاتی‌اند.

**جلسهٔ بعدی:** gpu-draw-calls — GPU و draw calls
