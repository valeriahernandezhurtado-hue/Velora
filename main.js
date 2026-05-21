// VELORA — main.js
// Actividad 5 — Raycaster + Hover + Click + UX Interactiva
// ════════════════════════════════════════════════

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ════════════════════════════════════════════════
// HERO
// ════════════════════════════════════════════════
const heroCanvas = document.getElementById('velora-canvas');
const heroRenderer = new THREE.WebGLRenderer({ canvas: heroCanvas, antialias: true });
heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
heroRenderer.setSize(window.innerWidth, window.innerHeight);

const heroScene = new THREE.Scene();
heroScene.background = new THREE.Color(0x18130e);
heroScene.fog = new THREE.FogExp2(0x18130e, 0.045);

const heroCamera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
heroCamera.position.set(0, 0, 7);

heroScene.add(new THREE.AmbientLight(0xD8C3A5, 0.5));
const heroKey = new THREE.DirectionalLight(0xffffff, 2);
heroKey.position.set(4, 6, 5);
heroScene.add(heroKey);
const heroRim = new THREE.DirectionalLight(0xB89B7A, 1);
heroRim.position.set(-4, -2, -3);
heroScene.add(heroRim);

const fMat1 = new THREE.MeshStandardMaterial({ color: 0xD8C3A5, roughness: 0.9, metalness: 0.0 });
const fMat2 = new THREE.MeshStandardMaterial({ color: 0xB89B7A, roughness: 0.6, metalness: 0.2 });
const sphere1 = new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 32), fMat1);
sphere1.position.set(-3.5, 1.5, -3);
heroScene.add(sphere1);
const sphere2 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 24), fMat2);
sphere2.position.set(3, -1.5, -2);
heroScene.add(sphere2);
const sphere3 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), fMat1);
sphere3.position.set(-1.5, -2, -1);
heroScene.add(sphere3);

const pCount = 180;
const pPos = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  pPos[i*3]   = (Math.random()-0.5)*16;
  pPos[i*3+1] = (Math.random()-0.5)*10;
  pPos[i*3+2] = (Math.random()-0.5)*10;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
heroScene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({
  color: 0xD8C3A5, size: 0.03, transparent: true, opacity: 0.5, sizeAttenuation: true
})));

// Mouse parallax hero
const mouseParallax = { x: 0, y: 0 };
window.addEventListener('mousemove', e => {
  mouseParallax.x = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseParallax.y = (e.clientY / window.innerHeight - 0.5) * 2;
});

// ════════════════════════════════════════════════
// ESCENA VESTIDO
// ════════════════════════════════════════════════
const dressWrapper = document.getElementById('dress-wrapper');
const dressCanvas  = document.createElement('canvas');
dressWrapper.insertBefore(dressCanvas, dressWrapper.firstChild);

const dressRenderer = new THREE.WebGLRenderer({ canvas: dressCanvas, antialias: true });
dressRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
dressRenderer.setSize(dressWrapper.clientWidth, dressWrapper.clientHeight);
dressRenderer.shadowMap.enabled = true;
dressRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
dressRenderer.toneMapping = THREE.ACESFilmicToneMapping;
dressRenderer.toneMappingExposure = 1.4;

const dressScene = new THREE.Scene();
dressScene.background = new THREE.Color(0xD8C3A5);

const dressCamera = new THREE.PerspectiveCamera(36, dressWrapper.clientWidth / dressWrapper.clientHeight, 0.1, 50);
dressCamera.position.set(0, 1.2, 5);
dressCamera.lookAt(0, 0, 0);

dressScene.add(new THREE.AmbientLight(0xffffff, 3.0));
const dressKey = new THREE.DirectionalLight(0xffffff, 5.0);
dressKey.position.set(3, 6, 5);
dressKey.castShadow = true;
dressKey.shadow.mapSize.set(1024, 1024);
dressKey.shadow.camera.left   = -3;
dressKey.shadow.camera.right  =  3;
dressKey.shadow.camera.top    =  5;
dressKey.shadow.camera.bottom = -3;
dressKey.shadow.camera.near   = 0.5;
dressKey.shadow.camera.far    = 15;
dressKey.shadow.bias = -0.0005;
dressScene.add(dressKey);
const dressFill = new THREE.DirectionalLight(0xd0e8ff, 3.0);
dressFill.position.set(-4, 2, 3);
dressScene.add(dressFill);
const dressFront = new THREE.DirectionalLight(0xffffff, 2.5);
dressFront.position.set(0, -1, 6);
dressScene.add(dressFront);
const dressPoint = new THREE.PointLight(0x9bb8ff, 3.0, 12);
dressPoint.position.set(-2, 3, 3);
dressScene.add(dressPoint);

// PASO 7 — Light Helper (descomentar para visualizar luces)
// dressScene.add(new THREE.DirectionalLightHelper(dressKey, 1));

const dressControls = new OrbitControls(dressCamera, dressCanvas);
dressControls.enableDamping = true;
dressControls.dampingFactor = 0.06;
dressControls.autoRotate = true;
dressControls.autoRotateSpeed = 0.8;
dressControls.minDistance = 2;
dressControls.maxDistance = 9;
dressControls.minPolarAngle = Math.PI / 5;
dressControls.maxPolarAngle = Math.PI / 1.8;
dressControls.target.set(0, 0.5, 0);

const dressGround = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  new THREE.ShadowMaterial({ opacity: 0.12 })
);
dressGround.rotation.x = -Math.PI / 2;
dressGround.position.y = -1.5;
dressGround.receiveShadow = true;
dressScene.add(dressGround);

let dressMixer = null;
let dressModel  = null;
const clock = new THREE.Clock();

// PASO 3 — Raycaster para el vestido
const dressRaycaster = new THREE.Raycaster();
// PASO 4 — Vector2 del mouse
const dressMouse = new THREE.Vector2();
let dressHovered = false;


// Colores para hover del vestido


const loader = new GLTFLoader();
loader.load(
  './models/dress.glb',
  (gltf) => {
    dressModel = gltf.scene;
    const box = new THREE.Box3().setFromObject(dressModel);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale  = 2.8 / maxDim;
    dressModel.scale.setScalar(scale);
    dressModel.position.set(-center.x * scale, -box.min.y * scale - 1.5, -center.z * scale);
    dressModel.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) child.material.needsUpdate = true;
      }
    });
    dressScene.add(dressModel);

    // PASO 8 — Detectar animaciones
    console.log('Animaciones vestido:', gltf.animations);

    // PASO 9 — AnimationMixer
    if (gltf.animations && gltf.animations.length > 0) {
      dressMixer = new THREE.AnimationMixer(dressModel);
      dressMixer.clipAction(gltf.animations[0]).play();
    }
  },
  (xhr) => console.log(`Vestido: ${(xhr.loaded / xhr.total * 100).toFixed(0)}%`),
  (err) => console.error('Error modelo:', err)
);

// PASO 5 — Detectar movimiento del mouse sobre el canvas del vestido
dressCanvas.addEventListener('mousemove', (e) => {
  const rect = dressCanvas.getBoundingClientRect();
  // PASO 6 — Convertir coordenadas al sistema WebGL
  dressMouse.x =  ((e.clientX - rect.left) / rect.width)  * 2 - 1;
  dressMouse.y = -((e.clientY - rect.top)  / rect.height) * 2 + 1;
});

// PASO 10 — Evento click sobre el vestido
dressCanvas.addEventListener('click', () => {
  if (!dressModel) return;
  // PASO 7 — Actualizar raycaster
  dressRaycaster.setFromCamera(dressMouse, dressCamera);
  // PASO 8 — Detectar intersecciones
  const intersects = dressRaycaster.intersectObjects(dressModel.children, true);
  // PASO 12 — Debugging
  console.log('Click vestido — intersecciones:', intersects.length);
  if (intersects.length > 0) {
    // Cambiar color con cada click — feedback visual de selección
    
    dressModel.traverse((child) => {
      if (child.isMesh && child.material) {
        
        child.material.emissive = new THREE.Color(0xD8C3A5); child.material.emissiveIntensity = 0.08;
        child.material.needsUpdate = true;
      }
    });
    // Animación de escala al click — feedback visual elegante
    
    setTimeout(() => {
      
    }, 200);
    dressControls.autoRotate = !dressControls.autoRotate;
  }
});

// ════════════════════════════════════════════════
// ESCENA BOLSO
// ════════════════════════════════════════════════
const bagWrapper = document.getElementById('bag-wrapper');
const bagCanvas  = document.createElement('canvas');
bagWrapper.insertBefore(bagCanvas, bagWrapper.firstChild);

const bagRenderer = new THREE.WebGLRenderer({ canvas: bagCanvas, antialias: true });
bagRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
bagRenderer.setSize(bagWrapper.clientWidth, bagWrapper.clientHeight);
bagRenderer.shadowMap.enabled = false;

const bagScene = new THREE.Scene();
bagScene.background = new THREE.Color(0x111111);

const bagCamera = new THREE.PerspectiveCamera(38, bagWrapper.clientWidth / bagWrapper.clientHeight, 0.1, 50);
bagCamera.position.set(0, 0.5, 6.5);
bagCamera.lookAt(0, 0, 0);

bagScene.add(new THREE.AmbientLight(0xF5F1EA, 1.6));
const bagKey = new THREE.DirectionalLight(0xffffff, 3.5);
bagKey.position.set(4, 7, 5);
bagScene.add(bagKey);
const bagFill = new THREE.DirectionalLight(0xD8C3A5, 1.2);
bagFill.position.set(-5, 2, 3);
bagScene.add(bagFill);
const bagRim = new THREE.DirectionalLight(0xfff0d0, 0.9);
bagRim.position.set(0, -3, -5);
bagScene.add(bagRim);

const bagControls = new OrbitControls(bagCamera, bagCanvas);
bagControls.enableDamping = true;
bagControls.dampingFactor = 0.06;
bagControls.autoRotate = true;
bagControls.autoRotateSpeed = 1.0;
bagControls.minDistance = 4;
bagControls.maxDistance = 10;
bagControls.minPolarAngle = Math.PI / 5;
bagControls.maxPolarAngle = Math.PI / 1.9;

// BOLSO KELLY
const bag = new THREE.Group();
bagScene.add(bag);

const matBeige = new THREE.MeshStandardMaterial({ color: 0xC8AD8A, roughness: 0.76, metalness: 0.03 });
const matDark  = new THREE.MeshStandardMaterial({ color: 0x9A7B58, roughness: 0.82, metalness: 0.02 });
const matGold  = new THREE.MeshStandardMaterial({ color: 0xD4AF37, roughness: 0.10, metalness: 1.00 });
const BW = 2.0, BH = 1.55, BD = 0.70;

const bodyGeo = new THREE.BoxGeometry(BW, BH, BD, 4, 4, 2);
const bPos = bodyGeo.attributes.position;
for (let i = 0; i < bPos.count; i++) {
  const t = (bPos.getY(i) / BH + 0.5);
  bPos.setX(i, bPos.getX(i) * (1.0 - t * 0.20));
}
bPos.needsUpdate = true;
bodyGeo.computeVertexNormals();
const bagBody = new THREE.Mesh(bodyGeo, matBeige);
bag.add(bagBody);

const flapGeo = new THREE.BoxGeometry(BW * 0.96, BH * 0.40, BD * 1.02, 4, 2, 2);
const fPos = flapGeo.attributes.position;
for (let i = 0; i < fPos.count; i++) {
  const t = (fPos.getY(i) / (BH * 0.40) + 0.5);
  fPos.setX(i, fPos.getX(i) * (1.0 - t * 0.10));
}
fPos.needsUpdate = true;
flapGeo.computeVertexNormals();
const flapMesh = new THREE.Mesh(flapGeo, matDark);
flapMesh.position.y = BH * 0.5 + (BH * 0.40) * 0.5;
bag.add(flapMesh);

const sep = new THREE.Mesh(new THREE.BoxGeometry(BW * 0.97, 0.03, BD * 1.03), matDark);
sep.position.y = BH * 0.5;
bag.add(sep);

[-0.15, 0.15].forEach(x => {
  const sm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.28, 0.04), matDark);
  sm.position.set(x, BH * 0.5 - 0.14, BD * 0.5 + 0.01);
  bag.add(sm);
});

const plateMesh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.20, 0.035), matGold);
plateMesh.position.set(0, BH * 0.5 - 0.14, BD * 0.5 + 0.035);
bag.add(plateMesh);

const winMesh = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.09, 0.04),
  new THREE.MeshStandardMaterial({ color: 0xB8936A, roughness: 0.9 }));
winMesh.position.set(0, BH * 0.5 - 0.14, BD * 0.5 + 0.052);
bag.add(winMesh);

const cylMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.052, 20), matGold);
cylMesh.rotation.x = Math.PI / 2;
cylMesh.position.set(0, BH * 0.5 - 0.14, BD * 0.5 + 0.068);
bag.add(cylMesh);

const asaTopY = BH * 0.5 + BH * 0.40;
bag.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
  new THREE.Vector3(-0.30, asaTopY, 0),
  new THREE.Vector3(0, asaTopY + 0.70, 0),
  new THREE.Vector3(0.30, asaTopY, 0)
), 50, 0.055, 14, false), matDark));

const bagBase = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.03, 0.065, BD + 0.03), matDark);
bagBase.position.y = -BH * 0.5 - 0.033;
bag.add(bagBase);

const footGeo = new THREE.CylinderGeometry(0.040, 0.048, 0.055, 14);
[[-BW*0.44,-BH*0.5-0.06, BD*0.42],[ BW*0.44,-BH*0.5-0.06, BD*0.42],
 [-BW*0.44,-BH*0.5-0.06,-BD*0.42],[ BW*0.44,-BH*0.5-0.06,-BD*0.42]
].forEach(([x,y,z]) => {
  const foot = new THREE.Mesh(footGeo, matGold);
  foot.position.set(x, y, z);
  bag.add(foot);
});

bag.position.y = 0.15;

const fakeShadow = new THREE.Mesh(
  new THREE.CircleGeometry(1.1, 64),
  new THREE.MeshBasicMaterial({ color: 0x8a6a40, transparent: true, opacity: 0.18 })
);
fakeShadow.rotation.x = -Math.PI / 2;
fakeShadow.position.set(0, -BH * 0.5 - 0.13, 0);
bagScene.add(fakeShadow);

// ── PASO 3 — Raycaster para el bolso ──
const bagRaycaster = new THREE.Raycaster();
// PASO 4 — Vector2 del mouse
const bagMouse = new THREE.Vector2();

// Estado hover del bolso
let bagIsHovered = false;
const BAG_COLOR_NORMAL = new THREE.Color(0xC8AD8A);



// PASO 5 — Detectar movimiento del mouse sobre el canvas del bolso
bagCanvas.addEventListener('mousemove', (e) => {
  const rect = bagCanvas.getBoundingClientRect();
  // PASO 6 — Convertir coordenadas WebGL
  bagMouse.x =  ((e.clientX - rect.left) / rect.width)  * 2 - 1;
  bagMouse.y = -((e.clientY - rect.top)  / rect.height) * 2 + 1;
});

// PASO 10 — Click sobre el bolso
bagCanvas.addEventListener('click', () => {
  // PASO 7 — Actualizar raycaster
  bagRaycaster.setFromCamera(bagMouse, bagCamera);
  // PASO 8 — Detectar intersecciones con todos los hijos del grupo bag
  const intersects = bagRaycaster.intersectObjects(bag.children, true);
  // PASO 12 — Debugging
  console.log('Click bolso — intersecciones:', intersects.length);
  if (intersects.length > 0) {
    // Feedback visual — parar/reanudar autorotación
    bagControls.autoRotate = !bagControls.autoRotate;
    // Feedback visual — flash dorado en la hebilla
    matGold.emissive = new THREE.Color(0xD4AF37);
    matGold.emissiveIntensity = 0.3;
    setTimeout(() => {
      matGold.emissive = new THREE.Color(0x000000);
      matGold.emissiveIntensity = 0;
    }, 400);
    // Cambiar cursor
    bagCanvas.style.cursor = bagControls.autoRotate ? 'grab' : 'pointer';
    console.log('Bolso clickeado — autoRotate:', bagControls.autoRotate);
  }
});

// ════════════════════════════════════════════════
// ANIMATION LOOP
// ════════════════════════════════════════════════
function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  const t = clock.elapsedTime;

  // Hero
  sphere1.position.y = 1.5  + Math.sin(t * 0.30) * 0.30;
  sphere2.position.y = -1.5 + Math.sin(t * 0.40 + 1.0) * 0.20;
  sphere3.position.y = -2.0 + Math.sin(t * 0.50 + 2.0) * 0.15;
  heroCamera.position.x += (mouseParallax.x * 0.5 - heroCamera.position.x) * 0.04;
  heroCamera.position.y += (-mouseParallax.y * 0.3 - heroCamera.position.y) * 0.04;
  heroCamera.lookAt(0, 0, 0);
  heroRenderer.render(heroScene, heroCamera);

  // Vestido — AnimationMixer
  if (dressMixer) dressMixer.update(delta);

  // PASO 7 — Actualizar raycaster del vestido en cada frame
  if (dressModel) {
    dressRaycaster.setFromCamera(dressMouse, dressCamera);
    const intersects = dressRaycaster.intersectObjects(dressModel.children, true);
    // PASO 9 — Efecto hover vestido
    if (intersects.length > 0 && !dressHovered) {
      dressHovered = true;
      dressCanvas.style.cursor = 'pointer';
      // Feedback: iluminación suave al hovear
      dressModel.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.emissive = new THREE.Color(0xF5F1EA); child.material.emissiveIntensity = 0.06;
        }
      });
    } else if (intersects.length === 0 && dressHovered) {
      dressHovered = false;
      dressCanvas.style.cursor = 'grab';
      dressModel.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.emissiveIntensity = 0;
        }
      });
    }
  }
  dressControls.update();
  dressRenderer.render(dressScene, dressCamera);

  // PASO 7 — Actualizar raycaster del bolso en cada frame
  bagRaycaster.setFromCamera(bagMouse, bagCamera);
  const bagIntersects = bagRaycaster.intersectObjects(bag.children, true);

  // PASO 9 — Efecto hover bolso
  if (bagIntersects.length > 0 && !bagIsHovered) {
    bagIsHovered = true;
    bagCanvas.style.cursor = 'pointer';
    // Feedback visual: bolso se aclara y recibe emissive suave
    
    matBeige.emissive.set(new THREE.Color(0xD8C3A5));
    matBeige.emissiveIntensity = 0.07;
    // Escala suave hacia arriba
    
    bagControls.autoRotateSpeed = 2.5;
  } else if (bagIntersects.length === 0 && bagIsHovered) {
    bagIsHovered = false;
    bagCanvas.style.cursor = 'grab';
    // Volver al estado normal
    
    matBeige.emissive.set(new THREE.Color(0x000000));
    matBeige.emissiveIntensity = 0;
    
    bagControls.autoRotateSpeed = 1.0;
  }

  bag.position.y = 0.15 + Math.sin(t * 0.65) * 0.07;
  bagControls.update();
  bagRenderer.render(bagScene, bagCamera);
}

animate();

// ════════════════════════════════════════════════
// RESPONSIVE
// ════════════════════════════════════════════════
window.addEventListener('resize', () => {
  heroRenderer.setSize(window.innerWidth, window.innerHeight);
  heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  heroCamera.aspect = window.innerWidth / window.innerHeight;
  heroCamera.updateProjectionMatrix();
});

new ResizeObserver(() => {
  const w = dressWrapper.clientWidth, h = dressWrapper.clientHeight;
  dressRenderer.setSize(w, h);
  dressRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  dressCamera.aspect = w / h;
  dressCamera.updateProjectionMatrix();
}).observe(dressWrapper);

new ResizeObserver(() => {
  const w = bagWrapper.clientWidth, h = bagWrapper.clientHeight;
  bagRenderer.setSize(w, h);
  bagRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  bagCamera.aspect = w / h;
  bagCamera.updateProjectionMatrix();
}).observe(bagWrapper);

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });