# تمرین‌ها — جلسهٔ ۶

## آسان

1. یک `fovToRadians` و `radiansToFov` helper اضافه کن.
2. برای `projectToNDC` یک `ndcToScreen` تابع بنویس که NDC را به pixel coordinates تبدیل کند.
3. `perspectiveMatrix` را برای `fov=90, aspect=1, near=1, far=100` تست کن.

## متوسط

4. یک `Frustum` کلاس بساز که ۶ plane را نگه دارد و `containsPoint()` و `intersectsSphere()` داشته باشد.
5. برای `lookAtMatrix` یک `orbitCamera()` تابع بنویس که radius/theta/phi بگیرد و eye position را حساب کند.
6. `multiplyMat4` را به `mat4MultiplyVec4` گسترش بده که مستقیماً vec4 را transform کند.

## سخت

7. یک `PerspectiveCamera` کلاس بساز که position, target, fov, near, far را نگه دارد و `getProjectionMatrix()` و `getViewMatrix()` برگرداند.
8. برای orthographic یک `fitToView()` تابع بنویس که object bounds را بگیرد و ortho params مناسب بسازد.
9. یک `CameraPath` بساز که چند keyframe position/target داشته باشد و `getCameraAt(t)` interpolate کند.
