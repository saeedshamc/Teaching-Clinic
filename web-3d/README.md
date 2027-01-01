# Web 3D — دورهٔ جامع طراحی و توسعهٔ ۳بعدی وب

دوره‌ای ۱۵۰ جلسه‌ای، ۱۰ فازه: از ریاضیات و مبانی رندر تا Three.js، React Three Fiber، Shaderها، Blender، WebGPU، Performance، SEO و Deployment.

هر جلسه: تئوری گام‌به‌گام + پیاده‌سازی واقعی و تست‌شده + تمرین (آسان/متوسط/سخت) + راه‌حل + پروژهٔ کوچک.

**قوانین مهم:**
- همهٔ محتوای آموزشی فارسی؛ کد، shader، کامیت‌ها انگلیسی.
- کد باید واقعاً اجرا شود — typecheck و build الزامی.
- Assetها فقط procedural یا CC0/licensed — هر source در `ASSETS.md` ثبت می‌شود.
- هیچ `node_modules` یا build output در repo نیست.
- Accessibility و SEO از جلسهٔ اول لحاظ می‌شود.
- هر جلسه یک کامیت Conventional جداگانه + push.

## دوره‌های مرتبط در همین repo (cross-link)

- `nextjs/` — Next.js (برای R3F integration و deployment مرجع است)
- `js/` و `TypeScript/` — مبانی JavaScript/TypeScript
- `engineering-foundations/` — SEO، performance، security و deployment
- `Docker/` — containerization برای deployment

## نقشهٔ کامل دوره

### فاز 1 — Setup + Foundations + JS/TS Math (جلسات 1–12)

| # | جلسه | توضیح |
|---|---|---|
| 1 | web-3d-landscape-tools | وب ۳بعدی چیست، GPU/WebGL2/WebGPU check و ابزارها |
| 2 | first-vite-threejs-project | اولین پروژه Vite+TS، نصب Three.js، اولین cube چرخان، نصب Blender |
| 3 | git-workflow-asset-conventions | git config، repo، .gitignore، قوانین ذخیرهٔ asset و license |
| 4 | coordinate-systems-vectors | سیستم‌های مختصات، vectorها و math پایهٔ ۳بعدی |
| 5 | rendering-pipeline | vertex processing، rasterization، fragment processing |
| 6 | cameras-projections | perspective vs orthographic، frustum، projection math |
| 7 | gpu-draw-calls | GPU چطور کار می‌کند، draw callها و batching |
| 8 | webgl-vs-webgpu-loop | مقایسه WebGL/WebGPU، requestAnimationFrame و browser loop |
| 9 | modern-js-es-modules | ES modules، async loading، Vite و TypeScript برای ۳بعدی |
| 10 | vectors-spaces-transforms | Vector math، coordinate spaces و transformها |
| 11 | matrices-quaternions-euler | ماتریس‌ها، quaternionها و Euler angles |
| 12 | interpolation-easing | lerp، easing functions و دموهای interactive |

### فاز 2 — Three.js Core (جلسات 13–28)

| # | جلسه | توضیح |
|---|---|---|
| 13 | scene-camera-renderer | اولین scene کامل با Three.js: Scene، Camera، WebGLRenderer |
| 14 | animation-loop-clock | requestAnimationFrame، Clock و delta time |
| 15 | geometries-buffergeometry | BoxGeometry تا BufferGeometry سفارشی با attributes |
| 16 | materials-intro | از MeshBasicMaterial تا MeshStandardMaterial |
| 17 | meshes-groups-scene-graph | Object3D hierarchy و scene graph |
| 18 | transformations | position/rotation/scale، matrix updates و local vs world |
| 19 | lights-and-shadows | انواع نورها، shadow maps و تنظیمات |
| 20 | textures-and-uvs | Texture loading، UV mapping و wrapping |
| 21 | color-management | color management، tone mapping و output color space |
| 22 | controls | OrbitControls و سایر controls |
| 23 | raycasting-picking | Raycaster، pointer events و object picking |
| 24 | loaders-loading-manager | GLTFLoader، LoadingManager و progress UI |
| 25 | helpers-debugging | AxesHelper، lil-gui، stats.js |
| 26 | responsive-dpr | resize handling، devicePixelRatio و fullscreen |
| 27 | disposal-memory | dispose geometries/materials/textures و memory leaks |
| 28 | mini-scene-project | مینی‌پروژه: ترکیب مفاهیم core در یک scene |

### فاز 3 — Three.js Intermediate (جلسات 29–40)

| # | جلسه | توضیح |
|---|---|---|
| 29 | pbr-materials-deep | تئوری PBR، metalness/roughness و workflow |
| 30 | environment-maps-hdri | env maps، RoomEnvironment و HDRI lighting |
| 31 | reflections-clearcoat | reflectionها، clearcoat و MeshPhysicalMaterial |
| 32 | post-processing-intro | EffectComposer، RenderPass و pipeline |
| 33 | bloom-dof | UnrealBloomPass، BokehPass و افکت‌های cinematic |
| 34 | ssao-outlines-colorgrading | SSAO pass، outline و color grading |
| 35 | instancing | InstancedMesh برای هزاران object با یک draw call |
| 36 | lod | THREE.LOD و distance-based quality |
| 37 | particles-points | Points، particle systems و BufferGeometry particles |
| 38 | sprites-3d-text | Sprites، TextGeometry و FontLoader |
| 39 | render-targets-clipping | WebGLRenderTarget، clipping planes و stencil |
| 40 | advanced-cameras-scroll | camera rigs، scroll-driven scenes و custom geometry |

### فاز 4 — glTF Pipeline + Blender I (جلسات 41–55)

| # | جلسه | توضیح |
|---|---|---|
| 41 | gltf-structure | آناتومی glTF/GLB، buffers، accessors و inspection |
| 42 | loading-inspecting-models | GLTFLoader، traverse، animations و debugging |
| 43 | draco-meshopt | فشرده‌سازی geometry با Draco و Meshopt |
| 44 | ktx2-basis-textures | فشرده‌سازی texture با KTX2 و Basis Universal |
| 45 | gltf-transform-gltfpack | CLI optimization pipeline برای assetها |
| 46 | textures-atlasing-baking | texture sizing، atlasing و baking |
| 47 | naming-budgets-licensing | conventions، asset budgets و ASSETS.md |
| 48 | cdn-delivery-caching | CDN strategy، cache headers و asset delivery |
| 49 | blender-basics-interface | interface، navigation، اولین مدل برای وب |
| 50 | modeling-modifiers | ابزارهای modeling و modifiers |
| 51 | uv-unwrapping | UV unwrap، seams و packing |
| 52 | pbr-materials-blender | Principled BSDF، node setup و export-ready materials |
| 53 | lighting-baking | light setup، lightmaps و AO baking |
| 54 | rigging-animation-basics | armatures، keyframes، shape keys و NLA |
| 55 | geometry-nodes-basics | مقدمه‌ای بر Geometry Nodes |

### فاز 5 — Blender II + Shaders I (جلسات 56–69)

| # | جلسه | توضیح |
|---|---|---|
| 56 | topology-poly-budget | بهینه‌سازی topology و polygon budgets |
| 57 | gltf-export-verify | export settings درست و verify در Three.js |
| 58 | blender-python-headless | scripting با bpy در headless برای pipeline تکرارپذیر |
| 59 | product-viewer-assets | ساخت assetهای product viewer |
| 60 | environment-scene-assets | ساخت environment scene برای HDRI/scene |
| 61 | texture-painting-detail | texture painting و افزودن جزئیات |
| 62 | blender-web-pipeline | pipeline کامل Blender به web، checklist و reproducible exports |
| 63 | glsl-fundamentals | ساختار GLSL، vertex و fragment shader |
| 64 | shader-materials | تفاوت ShaderMaterial و RawShaderMaterial |
| 65 | uniforms-attributes-varyings | data flow در shaderها |
| 66 | onbeforecompile-extend | extend کردن built-in materials |
| 67 | noise-functions | value noise، simplex و fbm |
| 68 | sdf-gradients | signed distance functions و gradients |
| 69 | distortions-wave-effects | vertex distortion و wave effects |

### فاز 6 — Shaders II + React Three Fiber I (جلسات 70–84)

| # | جلسه | توضیح |
|---|---|---|
| 70 | fresnel-dissolve-reveal | fresnel، dissolve و reveal effects |
| 71 | procedural-textures | تولید textureهای procedural در shader |
| 72 | custom-postprocessing | post-processing shaderهای سفارشی |
| 73 | gpgpu-particles | particleهای GPGPU با data textures |
| 74 | shader-debugging | تکنیک‌های debugging برای shaderها |
| 75 | tsl-wgsl-intro | node-based shaders (TSL) و مقدمه‌ای بر WGSL |
| 76 | shader-gallery-project | مجموعه‌ای از افکت‌های shader در یک gallery |
| 77 | r3f-fundamentals | Canvas، declarative scene و render loop |
| 78 | drei-helpers | ecosystem کامل drei: controls، loaders، helpers |
| 79 | r3f-hooks | useFrame، useThree، useLoader و lifecycle |
| 80 | zustand-state | state management برای ۳بعدی در React |
| 81 | leva-controls | Leva برای tweakable parameters |
| 82 | r3f-postprocessing | postprocessing در React Three Fiber |
| 83 | suspense-loading | Suspense boundaries، useProgress و loading UX |
| 84 | r3f-performance-patterns | جلوگیری از re-render، refs و instancing در React |

### فاز 7 — R3F II + Animation & Interaction (جلسات 85–100)

| # | جلسه | توضیح |
|---|---|---|
| 85 | r3f-physics-rapier | @react-three/rapier برای physics در React |
| 86 | r3f-in-nextjs | integrate کردن R3F در Next.js، SSR pitfalls |
| 87 | reusable-3d-components | الگوهای ساخت component library برای ۳بعدی |
| 88 | r3f-events-interaction | pointer events و interaction در R3F |
| 89 | r3f-custom-shaders | ShaderMaterial و onBeforeCompile در React |
| 90 | r3f-testing | تست unit و integration برای کامپوننت‌های ۳بعدی |
| 91 | animation-mixer | AnimationMixer، skeletal animation و blending |
| 92 | morph-targets | morph targets و facial animation |
| 93 | gsap-timelines | GSAP integration برای animationهای complex |
| 94 | scroll-driven-3d | scroll-triggered ۳بعدی storytelling |
| 95 | camera-path-animation | camera moves و path animation |
| 96 | springs-physics-motion | spring animations و motion physics |
| 97 | pointer-touch-interaction | pointer/touch controls و responsive interaction |
| 98 | gestures-drag | drag controls، gestures و OrbitControls advanced |
| 99 | page-transitions | transition بین sceneها و route changes |
| 100 | audio-reactive-motion | audio-reactive visuals و motion design principles |

### فاز 8 — Physics + WebGPU + Legacy/Alternatives (جلسات 101–115)

| # | جلسه | توضیح |
|---|---|---|
| 101 | physics-intro | مقدمه‌ای بر rigid body physics |
| 102 | colliders-events | colliderها و collision events |
| 103 | character-controllers | character controller برای third-person |
| 104 | constraints-joints | constraints و joints برای physical interactions |
| 105 | faked-physics | physics جعلی و ارزان برای VFX |
| 106 | webgpu-fundamentals | مبانی WebGPU و feature detection |
| 107 | three-webgpurenderer | WebGPURenderer در Three.js |
| 108 | tsl-compute | node-based shaders و compute shaders |
| 109 | feature-detection-fallback | fallback به WebGL برای WebGPU |
| 110 | stable-vs-experimental | وضعیت فعلی WebGPU و TSL |
| 111 | raw-webgl2 | WebGL2 خام برای درک libraries |
| 112 | three-legacy-migration | APIهای حذف‌شده و migration guide |
| 113 | babylon-playcanvas | بررسی Babylon.js و PlayCanvas با مثال کوچک |
| 114 | aframe-model-viewer | A-Frame و model-viewer برای embed ساده |
| 115 | spline-nocode | ابزارهای no-code مثل Spline و چه زمانی انتخابشان کنیم |

### فاز 9 — Design/UX + Performance + SEO/A11y (جلسات 116–131)

| # | جلسه | توضیح |
|---|---|---|
| 116 | art-direction-composition | art direction، composition و visual hierarchy |
| 117 | lighting-mood-color | طراحی نور، mood و color grading |
| 118 | typography-and-3d | typography در ۳بعدی و HTML overlay |
| 119 | hybrid-html-3d | layoutهای hybrid، camera UX و scroll integration |
| 120 | loading-mobile-visual-system | loading UX، mobile-first و visual system منسجم |
| 121 | performance-budget | تنظیم و enforce کردن performance budget |
| 122 | draw-calls-instancing | draw call optimization، instancing و batching |
| 123 | culling-lod | frustum/occlusion culling و LOD |
| 124 | geometry-texture-memory | مدیریت memory برای geometry و texture |
| 125 | compression-runtime | Draco/KTX2 decoding و runtime performance |
| 126 | gpu-profiling | Spector.js، browser tools و renderer.info |
| 127 | adaptive-quality | adaptive quality، dynamic resolution و mobile strategy |
| 128 | leaks-lazy-on-demand | memory leak hunting، lazy loading و CWV impact |
| 129 | seo-for-3d-sites | SEO برای سایت‌های canvas: HTML content، metadata، structured data |
| 130 | accessibility-3d | reduced motion، keyboard alternatives و text alternatives |
| 131 | compatibility-fallbacks | feature detection، graceful degradation و no-WebGL fallbacks |

### فاز 10 — Applied Domains + Deployment + Capstone (جلسات 132–150)

| # | جلسه | توضیح |
|---|---|---|
| 132 | product-configurator | configurator با variants و materials |
| 133 | 3d-portfolio-landing | portfolio و landing pageهای ۳بعدی |
| 134 | 3d-data-viz | globes، charts و graphs در ۳بعدی |
| 135 | arch-realestate-viewer | viewerهای architectural و real estate |
| 136 | webxr-vr-ar | مبانی WebXR برای VR و AR |
| 137 | web-games | game loop، input و scoring برای بازی ساده |
| 138 | maps-terrain | maps و terrain visualization |
| 139 | generative-audio-art | generative art و audio-reactive visuals |
| 140 | 3d-ecommerce | ۳بعدی در e-commerce: product pages و AR try-on |
| 141 | educational-scientific-viz | visualization آموزشی و علمی |
| 142 | applied-domains-review | مرور و جمع‌بندی applied domains |
| 143 | production-builds | Vite و Next.js production builds برای ۳بعدی |
| 144 | cdn-caching-compression | CDN strategy، cache headers و compression برای assets |
| 145 | cicd-monitoring | pipeline خودکار و monitoring در production |
| 146 | capstone-scroll-landing | landing page اسکرول‌محور immersive با همهٔ مفاهیم |
| 147 | capstone-product-configurator | configurator با glTF variants و real-time customization |
| 148 | capstone-data-viz-dashboard | dashboard داده با globe/chart/graph |
| 149 | capstone-webxr-game | تجربهٔ WebXR یا game-like تعاملی |
| 150 | capstone-flagship-site | سایت flagship کامل: Next.js + R3F + performance budget + SEO + a11y + CI |

## چک‌لیست فازها

- [x] فاز 1 (1–12)
- [x] فاز 2 (13–28)
- [x] فاز 3 (29–40)
- [x] فاز 4 (41–55)
- [x] فاز 5 (56–69)
- [x] فاز 6 (70–84)
- [x] فاز 7 (85–100)
- [x] فاز 8 (101–115)
- [x] فاز 9 (116–131)
- [x] فاز 10 (132–150)

## وضعیت نهایی دوره

✅ **دورهٔ ۱۵۰ جلسه‌ای web-3d کامل شد.** هر ۱۰ فاز و هر ۱۵۰ جلسه شامل README (فارسی)، کد TypeScript تست‌شده با vitest، تمرین‌ها، راه‌حل‌ها و پروژهٔ کوچک است. جزئیات در PROGRESS.md.
