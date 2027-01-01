# Web 3D — Progress

## فازها

- [x] فاز 1 — Setup + Foundations + JS/TS Math (1-12)
- [x] فاز 2 — Three.js Core (13-28)
- [x] فاز 3 — Three.js Intermediate (29-40)
- [x] فاز 4 — glTF Pipeline + Blender I (41-55)
- [x] فاز 5 — Blender II + Shaders I (56-69)
- [x] فاز 6 — Shaders II + React Three Fiber I (70-84)
- [x] فاز 7 — R3F II + Animation & Interaction (85-100)
- [x] فاز 8 — Physics + WebGPU + Legacy/Alternatives (101-115)
- [ ] فاز 9 — Design/UX + Performance + SEO/A11y (116-131)
- [ ] فاز 10 — Applied Domains + Deployment + Capstone (132-150)

## جلسات

### فاز 1 — Setup + Foundations + JS/TS Math

- [x] 001 web-3d-landscape-tools — وب ۳بعدی چیست، GPU/WebGL2/WebGPU check و ابزارها
- [x] 002 first-vite-threejs-project — اولین پروژه Vite+TS، نصب Three.js، اولین cube چرخان، نصب Blender
- [x] 003 git-workflow-asset-conventions — git config، repo، .gitignore، قوانین ذخیرهٔ asset و license
- [x] 004 coordinate-systems-vectors — سیستم‌های مختصات، vectorها و math پایهٔ ۳بعدی
- [x] 005 rendering-pipeline — vertex processing، rasterization، fragment processing
- [x] 006 cameras-projections — perspective vs orthographic، frustum، projection math
- [x] 007 gpu-draw-calls — GPU چطور کار می‌کند، draw callها و batching
- [x] 008 webgl-vs-webgpu-loop — مقایسه WebGL/WebGPU، requestAnimationFrame و browser loop
- [x] 009 modern-js-es-modules — ES modules، async loading، Vite و TypeScript برای ۳بعدی
- [x] 010 vectors-spaces-transforms — Vector math، coordinate spaces و transformها
- [x] 011 matrices-quaternions-euler — ماتریس‌ها، quaternionها و Euler angles
- [x] 012 interpolation-easing — lerp، easing functions و دموهای interactive

### فاز 2 — Three.js Core

- [x] 013 scene-camera-renderer — اولین scene کامل با Three.js: Scene، Camera، WebGLRenderer
- [x] 014 animation-loop-clock — requestAnimationFrame، Clock و delta time
- [x] 015 geometries-buffergeometry — BoxGeometry تا BufferGeometry سفارشی با attributes
- [x] 016 materials-intro — از MeshBasicMaterial تا MeshStandardMaterial
- [x] 017 meshes-groups-scene-graph — Object3D hierarchy و scene graph
- [x] 018 transformations — position/rotation/scale، matrix updates و local vs world
- [x] 019 lights-and-shadows — انواع نورها، shadow maps و تنظیمات
- [x] 020 textures-and-uvs — Texture loading، UV mapping و wrapping
- [x] 021 color-management — color management، tone mapping و output color space
- [x] 022 controls — OrbitControls و سایر controls
- [x] 023 raycasting-picking — Raycaster، pointer events و object picking
- [x] 024 loaders-loading-manager — GLTFLoader، LoadingManager و progress UI
- [x] 025 helpers-debugging — AxesHelper، lil-gui، stats.js
- [x] 026 responsive-dpr — resize handling، devicePixelRatio و fullscreen
- [x] 027 disposal-memory — dispose geometries/materials/textures و memory leaks
- [x] 028 mini-scene-project — مینی‌پروژه: ترکیب مفاهیم core در یک scene

### فاز 3 — Three.js Intermediate

- [x] 029 pbr-materials-deep — تئوری PBR، metalness/roughness و workflow
- [x] 030 environment-maps-hdri — env maps، RoomEnvironment و HDRI lighting
- [x] 031 reflections-clearcoat — reflectionها، clearcoat و MeshPhysicalMaterial
- [x] 032 post-processing-intro — EffectComposer، RenderPass و pipeline
- [x] 033 bloom-dof — UnrealBloomPass، BokehPass و افکت‌های cinematic
- [x] 034 ssao-outlines-colorgrading — SSAO pass، outline و color grading
- [x] 035 instancing — InstancedMesh برای هزاران object با یک draw call
- [x] 036 lod — THREE.LOD و distance-based quality
- [x] 037 particles-points — Points، particle systems و BufferGeometry particles
- [x] 038 sprites-3d-text — Sprites، TextGeometry و FontLoader
- [x] 039 render-targets-clipping — WebGLRenderTarget، clipping planes و stencil
- [x] 040 advanced-cameras-scroll — camera rigs، scroll-driven scenes و custom geometry

### فاز 4 — glTF Pipeline + Blender I

- [x] 041 gltf-structure — آناتومی glTF/GLB، buffers، accessors و inspection
- [x] 042 loading-inspecting-models — GLTFLoader، traverse، animations و debugging
- [x] 043 draco-meshopt — فشرده‌سازی geometry با Draco و Meshopt
- [x] 044 ktx2-basis-textures — فشرده‌سازی texture با KTX2 و Basis Universal
- [x] 045 gltf-transform-gltfpack — CLI optimization pipeline برای assetها
- [x] 046 textures-atlasing-baking — texture sizing، atlasing و baking
- [x] 047 naming-budgets-licensing — conventions، asset budgets و ASSETS.md
- [x] 048 cdn-delivery-caching — CDN strategy، cache headers و asset delivery
- [x] 049 blender-basics-interface — interface، navigation، اولین مدل برای وب
- [x] 050 modeling-modifiers — ابزارهای modeling و modifiers
- [x] 051 uv-unwrapping — UV unwrap، seams و packing
- [x] 052 pbr-materials-blender — Principled BSDF، node setup و export-ready materials
- [x] 053 lighting-baking — light setup، lightmaps و AO baking
- [x] 054 rigging-animation-basics — armatures، keyframes، shape keys و NLA
- [x] 055 geometry-nodes-basics — مقدمه‌ای بر Geometry Nodes

### فاز 5 — Blender II + Shaders I

- [x] 056 topology-poly-budget — بهینه‌سازی topology و polygon budgets
- [x] 057 gltf-export-verify — export settings درست و verify در Three.js
- [x] 058 blender-python-headless — scripting با bpy در headless برای pipeline تکرارپذیر
- [x] 059 product-viewer-assets — ساخت assetهای product viewer
- [x] 060 environment-scene-assets — ساخت environment scene برای HDRI/scene
- [x] 061 texture-painting-detail — texture painting و افزودن جزئیات
- [x] 062 blender-web-pipeline — pipeline کامل Blender به web، checklist و reproducible exports
- [x] 063 glsl-fundamentals — ساختار GLSL، vertex و fragment shader
- [x] 064 shader-materials — تفاوت ShaderMaterial و RawShaderMaterial
- [x] 065 uniforms-attributes-varyings — data flow در shaderها
- [x] 066 onbeforecompile-extend — extend کردن built-in materials
- [x] 067 noise-functions — value noise، simplex و fbm
- [x] 068 sdf-gradients — signed distance functions و gradients
- [x] 069 distortions-wave-effects — vertex distortion و wave effects

### فاز 6 — Shaders II + React Three Fiber I

- [x] 070 fresnel-dissolve-reveal — fresnel، dissolve و reveal effects
- [x] 071 procedural-textures — تولید textureهای procedural در shader
- [x] 072 custom-postprocessing — post-processing shaderهای سفارشی
- [x] 073 gpgpu-particles — particleهای GPGPU با data textures
- [x] 074 shader-debugging — تکنیک‌های debugging برای shaderها
- [x] 075 tsl-wgsl-intro — node-based shaders (TSL) و مقدمه‌ای بر WGSL
- [x] 076 shader-gallery-project — مجموعه‌ای از افکت‌های shader در یک gallery
- [x] 077 r3f-fundamentals — Canvas، declarative scene و render loop
- [x] 078 drei-helpers — ecosystem کامل drei: controls، loaders، helpers
- [x] 079 r3f-hooks — useFrame، useThree، useLoader و lifecycle
- [x] 080 zustand-state — state management برای ۳بعدی در React
- [x] 081 leva-controls — Leva برای tweakable parameters
- [x] 082 r3f-postprocessing — postprocessing در React Three Fiber
- [x] 083 suspense-loading — Suspense boundaries، useProgress و loading UX
- [x] 084 r3f-performance-patterns — جلوگیری از re-render، refs و instancing در React

### فاز 7 — R3F II + Animation & Interaction

- [x] 085 r3f-physics-rapier — @react-three/rapier برای physics در React
- [x] 086 r3f-in-nextjs — integrate کردن R3F در Next.js، SSR pitfalls
- [x] 087 reusable-3d-components — الگوهای ساخت component library برای ۳بعدی
- [x] 088 r3f-events-interaction — pointer events و interaction در R3F
- [x] 089 r3f-custom-shaders — ShaderMaterial و onBeforeCompile در React
- [x] 090 r3f-testing — تست unit و integration برای کامپوننت‌های ۳بعدی
- [x] 091 animation-mixer — AnimationMixer، skeletal animation و blending
- [x] 092 morph-targets — morph targets و facial animation
- [x] 093 gsap-timelines — GSAP integration برای animationهای complex
- [x] 094 scroll-driven-3d — scroll-triggered ۳بعدی storytelling
- [x] 095 camera-path-animation — camera moves و path animation
- [x] 096 springs-physics-motion — spring animations و motion physics
- [x] 097 pointer-touch-interaction — pointer/touch controls و responsive interaction
- [x] 098 gestures-drag — drag controls، gestures و OrbitControls advanced
- [x] 099 page-transitions — transition بین sceneها و route changes
- [x] 100 audio-reactive-motion — audio-reactive visuals و motion design principles

### فاز 8 — Physics + WebGPU + Legacy/Alternatives ✅

- [x] 101 physics-intro — مقدمه‌ای بر rigid body physics
- [x] 102 colliders-events — colliderها و collision events
- [x] 103 character-controllers — character controller برای third-person
- [x] 104 constraints-joints — constraints و joints برای physical interactions
- [x] 105 faked-physics — physics جعلی و ارزان برای VFX
- [x] 106 webgpu-fundamentals — مبانی WebGPU و feature detection
- [x] 107 three-webgpurenderer — WebGPURenderer در Three.js
- [x] 108 tsl-compute — node-based shaders و compute shaders
- [x] 109 feature-detection-fallback — fallback به WebGL برای WebGPU
- [x] 110 stable-vs-experimental — وضعیت فعلی WebGPU و TSL
- [x] 111 raw-webgl2 — WebGL2 خام برای درک libraries
- [x] 112 three-legacy-migration — APIهای حذف‌شده و migration guide
- [x] 113 babylon-playcanvas — بررسی Babylon.js و PlayCanvas با مثال کوچک
- [x] 114 aframe-model-viewer — A-Frame و model-viewer برای embed ساده
- [x] 115 spline-nocode — ابزارهای no-code مثل Spline و چه زمانی انتخابشان کنیم

### فاز 9 — Design/UX + Performance + SEO/A11y (در حال انجام)

- [x] 116 art-direction-composition — art direction، composition و visual hierarchy
- [x] 117 lighting-mood-color — طراحی نور، mood و color grading
- [x] 118 typography-and-3d — typography در ۳بعدی و HTML overlay
- [x] 119 hybrid-html-3d — layoutهای hybrid، camera UX و scroll integration
- [x] 120 loading-mobile-visual-system — loading UX، mobile-first و visual system منسجم
- [ ] 121 performance-budget — تنظیم و enforce کردن performance budget
- [ ] 122 draw-calls-instancing — draw call optimization، instancing و batching
- [ ] 123 culling-lod — frustum/occlusion culling و LOD
- [ ] 124 geometry-texture-memory — مدیریت memory برای geometry و texture
- [ ] 125 compression-runtime — Draco/KTX2 decoding و runtime performance
- [ ] 126 gpu-profiling — Spector.js، browser tools و renderer.info
- [ ] 127 adaptive-quality — adaptive quality، dynamic resolution و mobile strategy
- [ ] 128 leaks-lazy-on-demand — memory leak hunting، lazy loading و CWV impact
- [ ] 129 seo-for-3d-sites — SEO برای سایت‌های canvas: HTML content، metadata، structured data
- [ ] 130 accessibility-3d — reduced motion، keyboard alternatives و text alternatives
- [ ] 131 compatibility-fallbacks — feature detection، graceful degradation و no-WebGL fallbacks

### فاز 10 — Applied Domains + Deployment + Capstone

- [ ] 132 product-configurator — configurator با variants و materials
- [ ] 133 3d-portfolio-landing — portfolio و landing pageهای ۳بعدی
- [ ] 134 3d-data-viz — globes، charts و graphs در ۳بعدی
- [ ] 135 arch-realestate-viewer — viewerهای architectural و real estate
- [ ] 136 webxr-vr-ar — مبانی WebXR برای VR و AR
- [ ] 137 web-games — game loop، input و scoring برای بازی ساده
- [ ] 138 maps-terrain — maps و terrain visualization
- [ ] 139 generative-audio-art — generative art و audio-reactive visuals
- [ ] 140 3d-ecommerce — ۳بعدی در e-commerce: product pages و AR try-on
- [ ] 141 educational-scientific-viz — visualization آموزشی و علمی
- [ ] 142 applied-domains-review — مرور و جمع‌بندی applied domains
- [ ] 143 production-builds — Vite و Next.js production builds برای ۳بعدی
- [ ] 144 cdn-caching-compression — CDN strategy، cache headers و compression برای assets
- [ ] 145 cicd-monitoring — pipeline خودکار و monitoring در production
- [ ] 146 capstone-scroll-landing — landing page اسکرول‌محور immersive با همهٔ مفاهیم
- [ ] 147 capstone-product-configurator — configurator با glTF variants و real-time customization
- [ ] 148 capstone-data-viz-dashboard — dashboard داده با globe/chart/graph
- [ ] 149 capstone-webxr-game — تجربهٔ WebXR یا game-like تعاملی
- [ ] 150 capstone-flagship-site — سایت flagship کامل: Next.js + R3F + performance budget + SEO + a11y + CI
