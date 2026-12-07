import {
  CheckCircle2,
  Compass,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DOLPHIN_3D_HOTSPOTS } from '../../data/labData';
import { DolphinHotspot } from '../../types';
import { playDiscoveryTone } from '../../utils/soundEffects';
import { ArabicNote } from '../ArabicNote';

interface Dolphin3DExplorerProps {
  exploredHotspots: string[];
  savedVocab: string[];
  arabicSupport: boolean;
  soundMuted: boolean;
  onExploreHotspot: (hotspotId: string) => void;
  onToggleVocab: (word: string) => void;
  onToggleMute: () => void;
}

// Reusable math helpers outside animation loop (zero GC)
const _camTargetPos = new THREE.Vector3();
const _orbitTarget = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _bubbleDummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createDolphinSkinTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // V coordinate goes around circumference (0 = top dorsal, 0.5 = bottom belly, 1 = top dorsal)
  // U coordinate goes from tail (0) to nose tip (1)
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#466179'); // dorsal slate grey-blue
  grad.addColorStop(0.18, '#5E7C96'); // upper flank
  grad.addColorStop(0.34, '#8BA6BC'); // soft silver flank
  grad.addColorStop(0.45, '#E4EEF4'); // creamy belly transition
  grad.addColorStop(0.55, '#EEF5F9'); // bright soft belly
  grad.addColorStop(0.66, '#8BA6BC'); // other flank
  grad.addColorStop(0.82, '#5E7C96'); // upper flank
  grad.addColorStop(1.0, '#466179'); // dorsal ridge
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle organic skin mottling / sunlit water sheen streaks
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 42; i++) {
    const x = (i * 37) % 512;
    const y = ((i * 61) % 240) + 10;
    ctx.beginPath();
    ctx.ellipse(x, y, 22, 5, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Darker dorsal cape stripe near head & back
  const capeGrad = ctx.createLinearGradient(0, 0, 512, 0);
  capeGrad.addColorStop(0, 'rgba(52, 74, 94, 0.15)');
  capeGrad.addColorStop(0.55, 'rgba(48, 69, 89, 0.35)');
  capeGrad.addColorStop(0.88, 'rgba(56, 78, 99, 0.28)');
  capeGrad.addColorStop(1, 'rgba(70, 97, 121, 0.12)');
  ctx.fillStyle = capeGrad;
  ctx.fillRect(0, 0, 512, 75);
  ctx.fillRect(0, 437, 512, 75);

  // Subtle dolphin smile mouth line near rostrum (u ~ 0.80 - 0.97)
  ctx.strokeStyle = 'rgba(30, 48, 64, 0.65)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  // Left side mouth line (around v ~ 0.36)
  ctx.beginPath();
  ctx.moveTo(410, 178);
  ctx.quadraticCurveTo(455, 196, 496, 200);
  ctx.stroke();
  // Right side mouth line (around v ~ 0.64)
  ctx.beginPath();
  ctx.moveTo(410, 334);
  ctx.quadraticCurveTo(455, 316, 496, 312);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function createOceanBackdropTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#1389A8'); // sunlit ocean surface
  grad.addColorStop(0.32, '#0B5E7D'); // clear mid ocean
  grad.addColorStop(0.7, '#083A57'); // deeper turquoise navy
  grad.addColorStop(1.0, '#052236'); // ocean depth
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  // Soft sunlit caustic rays from above
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) {
    const rayGrad = ctx.createLinearGradient(40 * i, 0, 40 * i + 60, 280);
    rayGrad.addColorStop(0, 'rgba(125, 224, 240, 0.22)');
    rayGrad.addColorStop(1, 'rgba(125, 224, 240, 0.0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(i * 44, 0);
    ctx.lineTo(i * 44 + 26, 0);
    ctx.lineTo(i * 44 + 78, 300);
    ctx.lineTo(i * 44 + 28, 300);
    ctx.closePath();
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Builds a smooth anatomically sculpted fusiform dolphin body along X
 * from tail peduncle (x = -1.78) to rostrum nose tip (x = +1.82)
 */
function buildSculptedDolphinBodyGeometry(): THREE.BufferGeometry {
  // Control stations: [t (0=tail..1=nose), x, yCenter, radiusY (vertical), radiusZ (width), dorsalPinch]
  const stations: Array<[number, number, number, number, number]> = [
    [0.0, -1.78, -0.05, 0.045, 0.055],
    [0.08, -1.48, -0.02, 0.11, 0.095],
    [0.18, -1.12, 0.04, 0.18, 0.155],
    [0.3, -0.72, 0.11, 0.28, 0.24],
    [0.44, -0.25, 0.16, 0.37, 0.32],
    [0.58, 0.25, 0.16, 0.40, 0.355],
    [0.7, 0.68, 0.14, 0.36, 0.32],
    [0.8, 1.04, 0.11, 0.28, 0.25], // melon forehead
    [0.86, 1.25, 0.06, 0.20, 0.19], // melon slope down to rostrum
    [0.9, 1.38, -0.01, 0.115, 0.125], // rostrum base
    [0.96, 1.64, -0.025, 0.075, 0.09], // rostrum mid
    [1.0, 1.82, -0.02, 0.028, 0.036], // rounded rostrum tip
  ];

  // Interpolate smoothly along stations using CatmullRom splines
  const sampleCount = 52;
  const radialSegs = 32;

  const spinePts = stations.map((s) => new THREE.Vector3(s[1], s[2], 0));
  const rxPts = stations.map((s) => new THREE.Vector3(s[0], s[3], s[4]));
  const spineCurve = new THREE.CatmullRomCurve3(spinePts);
  const radCurve = new THREE.CatmullRomCurve3(rxPts);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const u = i / sampleCount;
    const center = spineCurve.getPoint(u);
    const rad = radCurve.getPoint(u);
    const ry = Math.max(0.012, rad.y);
    const rz = Math.max(0.015, rad.z);

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      // theta = 0 at top dorsal (+Y), PI/2 at +Z flank, PI at bottom belly (-Y)
      const theta = v * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Slightly fuller dorsal melon arch & flatter underside on rostrum
      let localY = cosT * ry;
      const localZ = sinT * rz;

      // Taper to closed cap at very tip and very end
      const endScale =
        i === 0 ? 0.15 : i === sampleCount ? 0.12 : 1.0;

      // Subtle ridge smoothness on dorsal spine
      if (u > 0.78 && u < 0.88 && cosT > 0.2) {
        localY *= 1.06;
      }

      positions.push(
        center.x,
        center.y + localY * endScale,
        localZ * endScale
      );
      uvs.push(u, v);
    }
  }

  const ringStride = radialSegs + 1;
  for (let i = 0; i < sampleCount; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * ringStride + j;
      const b = (i + 1) * ringStride + j;
      const c = (i + 1) * ringStride + (j + 1);
      const d = i * ringStride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildDorsalFinGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.34, 0);
  shape.bezierCurveTo(-0.22, 0.22, -0.26, 0.44, -0.34, 0.52);
  shape.bezierCurveTo(-0.18, 0.48, 0.08, 0.34, 0.28, 0.0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.026,
    bevelSize: 0.022,
    bevelSegments: 4,
    curveSegments: 18,
  });
  geo.translate(0, 0, -0.0225);
  geo.computeVertexNormals();
  return geo;
}

function buildPectoralFlipperGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.24, 0.08, 0.56, -0.04, 0.68, -0.22);
  shape.bezierCurveTo(0.46, -0.26, 0.16, -0.18, -0.06, -0.14);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.016,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.translate(0, 0, -0.014);
  geo.computeVertexNormals();
  return geo;
}

function buildTailFlukesGeometry(): THREE.ExtrudeGeometry {
  // Twin-lobed horizontal fluke with central notch in X-Y plane, later rotated flat
  const shape = new THREE.Shape();
  shape.moveTo(0.18, 0);
  // Right fluke lobe
  shape.bezierCurveTo(0.06, 0.26, -0.12, 0.58, -0.34, 0.72);
  shape.bezierCurveTo(-0.32, 0.44, -0.24, 0.18, -0.14, 0.05);
  // Central notch
  shape.lineTo(-0.08, 0);
  shape.lineTo(-0.14, -0.05);
  // Left fluke lobe
  shape.bezierCurveTo(-0.24, -0.18, -0.32, -0.44, -0.34, -0.72);
  shape.bezierCurveTo(-0.12, -0.58, 0.06, -0.26, 0.18, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.026,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 4,
    curveSegments: 18,
  });
  geo.translate(0, 0, -0.013);
  geo.rotateX(Math.PI / 2); // Lay flat horizontally in X-Z plane
  geo.computeVertexNormals();
  return geo;
}

export function Dolphin3DExplorer({
  exploredHotspots,
  savedVocab,
  arabicSupport,
  soundMuted,
  onExploreHotspot,
  onToggleVocab,
  onToggleMute,
}: Dolphin3DExplorerProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('smooth-body');
  const [isSwimming, setIsSwimming] = useState(true);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Refs to keep Three.js loop decoupled from React state re-renders
  const isSwimmingRef = useRef(true);
  const soundMutedRef = useRef(soundMuted);
  const onExploreRef = useRef(onExploreHotspot);
  const selectedIdRef = useRef(selectedHotspotId);
  const exploredIdsRef = useRef(exploredHotspots);
  const cameraTransitionRef = useRef<{
    active: boolean;
    camPos: THREE.Vector3;
    targetPos: THREE.Vector3;
  }>({
    active: false,
    camPos: new THREE.Vector3(0.7, 0.8, 3.85),
    targetPos: new THREE.Vector3(0, 0.12, 0),
  });
  const zoomControlRef = useRef<((factor: number) => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isSwimmingRef.current = isSwimming;
  }, [isSwimming]);

  useEffect(() => {
    soundMutedRef.current = soundMuted;
  }, [soundMuted]);

  useEffect(() => {
    onExploreRef.current = onExploreHotspot;
  }, [onExploreHotspot]);

  useEffect(() => {
    selectedIdRef.current = selectedHotspotId;
  }, [selectedHotspotId]);

  useEffect(() => {
    exploredIdsRef.current = exploredHotspots;
  }, [exploredHotspots]);

  const activeHotspot: DolphinHotspot =
    DOLPHIN_3D_HOTSPOTS.find((h) => h.id === selectedHotspotId) || DOLPHIN_3D_HOTSPOTS[3];

  const focusHotspot = (hotspot: DolphinHotspot) => {
    setSelectedHotspotId(hotspot.id);
    onExploreHotspot(hotspot.id);
    playDiscoveryTone(soundMutedRef.current);

    cameraTransitionRef.current = {
      active: true,
      camPos: new THREE.Vector3(...hotspot.cameraOffset),
      targetPos: new THREE.Vector3(...hotspot.position),
    };
  };

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    // Test WebGL support gracefully
    const probeCanvas = document.createElement('canvas');
    const hasWebgl = Boolean(
      probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl')
    );
    if (!hasWebgl) {
      setWebglUnavailable(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();

    const scene = new THREE.Scene();
    const bgTex = createOceanBackdropTexture();
    scene.background = bgTex;
    scene.fog = new THREE.FogExp2(0x094462, 0.065);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0.85, 0.75, 3.85);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    // Studio environment reflection on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Balanced warm sunlit top key + cool ocean fill + rim backlight
    const hemiLight = new THREE.HemisphereLight(0x7be0f5, 0x062d47, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5db, 2.1);
    keyLight.position.set(3.5, 6.2, 4.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -3.5;
      keyLight.shadow.camera.right = 3.5;
      keyLight.shadow.camera.top = 3.5;
      keyLight.shadow.camera.bottom = -3.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.15);
    rimLight.position.set(-4.2, 2.2, -3.5);
    scene.add(rimLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.enableRotate = true;
    controls.minDistance = 2.1;
    controls.maxDistance = 6.8;
    controls.target.set(0, 0.12, 0);
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };

    // Cancel scripted camera glide immediately when the user grabs controls
    const handleControlStart = () => {
      cameraTransitionRef.current.active = false;
    };
    controls.addEventListener('start', handleControlStart);

    // Expose zoom & reset helpers to UI dock buttons
    zoomControlRef.current = (factor: number) => {
      cameraTransitionRef.current.active = false;
      const dir = camera.position.clone().sub(controls.target);
      const nextLen = THREE.MathUtils.clamp(
        dir.length() * factor,
        controls.minDistance,
        controls.maxDistance
      );
      dir.setLength(nextLen);
      camera.position.copy(controls.target).add(dir);
      controls.update();
    };

    resetViewRef.current = () => {
      cameraTransitionRef.current = {
        active: true,
        camPos: new THREE.Vector3(0.85, 0.75, 3.85),
        targetPos: new THREE.Vector3(0, 0.12, 0),
      };
    };

    // === BUILD COMPOSITE 3D DOLPHIN ===
    const dolphinRoot = new THREE.Group();
    scene.add(dolphinRoot);

    const skinTex = createDolphinSkinTexture(renderer.capabilities.getMaxAnisotropy());
    const skinMat = new THREE.MeshPhysicalMaterial({
      map: skinTex,
      roughness: 0.34,
      metalness: 0.04,
      clearcoat: 0.58,
      clearcoatRoughness: 0.18,
    });

    const finMat = new THREE.MeshPhysicalMaterial({
      color: 0x456078,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.62,
      clearcoatRoughness: 0.16,
    });

    const eyeBallMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b121c,
      roughness: 0.06,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const eyeRingMat = new THREE.MeshStandardMaterial({
      color: 0x3b5267,
      roughness: 0.55,
      metalness: 0.02,
    });

    const blowholeMat = new THREE.MeshStandardMaterial({
      color: 0x263849,
      roughness: 0.65,
      metalness: 0.0,
    });

    // 1. Sculpted body & rostrum
    const bodyGeo = buildSculptedDolphinBodyGeometry();
    const bodyMesh = new THREE.Mesh(bodyGeo, skinMat);
    bodyMesh.castShadow = !isSoftwareGl;
    bodyMesh.receiveShadow = !isSoftwareGl;
    dolphinRoot.add(bodyMesh);

    // 2. Falcate Dorsal Fin
    const dorsalGeo = buildDorsalFinGeometry();
    const dorsalMesh = new THREE.Mesh(dorsalGeo, finMat);
    dorsalMesh.position.set(0.02, 0.44, 0);
    dorsalMesh.castShadow = !isSoftwareGl;
    dolphinRoot.add(dorsalMesh);

    // 3. Left & Right Pectoral Flippers
    const flipperGeo = buildPectoralFlipperGeometry();
    const rightFlipper = new THREE.Mesh(flipperGeo, finMat);
    rightFlipper.position.set(0.46, -0.08, 0.25);
    rightFlipper.rotation.set(0.52, -0.68, -0.42);
    rightFlipper.scale.set(0.95, 0.95, 0.95);
    dolphinRoot.add(rightFlipper);

    const leftFlipper = new THREE.Mesh(flipperGeo, finMat);
    leftFlipper.position.set(0.46, -0.08, -0.25);
    leftFlipper.rotation.set(-0.52, 0.68, -0.42);
    leftFlipper.scale.set(0.95, 0.95, -0.95);
    dolphinRoot.add(leftFlipper);

    // 4. Tail Fluke on articulated pivot for realistic up-down swimming motion
    const tailPivot = new THREE.Group();
    tailPivot.position.set(-1.72, -0.04, 0);
    const tailGeo = buildTailFlukesGeometry();
    const tailMesh = new THREE.Mesh(tailGeo, finMat);
    tailMesh.position.set(-0.08, 0, 0);
    tailPivot.add(tailMesh);
    dolphinRoot.add(tailPivot);

    // 5. Eyes (Left & Right) + catchlight highlight
    const eyeGeo = new THREE.SphereGeometry(0.044, 20, 20);
    const eyeRingGeo = new THREE.TorusGeometry(0.046, 0.011, 10, 20);
    const glintGeo = new THREE.SphereGeometry(0.011, 10, 10);
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xe6f8ff });

    ([1, -1] as const).forEach((side) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(1.1, 0.125, side * 0.205);

      const eyeBall = new THREE.Mesh(eyeGeo, eyeBallMat);
      eyeGroup.add(eyeBall);

      const eyeRing = new THREE.Mesh(eyeRingGeo, eyeRingMat);
      eyeRing.rotation.y = side > 0 ? 0.25 : Math.PI - 0.25;
      eyeGroup.add(eyeRing);

      const glint = new THREE.Mesh(glintGeo, glintMat);
      glint.position.set(0.02, 0.02, side * 0.032);
      eyeGroup.add(glint);

      dolphinRoot.add(eyeGroup);
    });

    // 6. Blowhole accent on top of head
    const blowholeGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.015, 16);
    const blowhole = new THREE.Mesh(blowholeGeo, blowholeMat);
    blowhole.position.set(0.92, 0.385, 0);
    blowhole.scale.set(0.7, 1, 1.35);
    dolphinRoot.add(blowhole);

    // 7. Subtle grounded caustic ring below dolphin (ocean floor light reflection)
    const causticCanvas = document.createElement('canvas');
    causticCanvas.width = 256;
    causticCanvas.height = 256;
    const cCtx = causticCanvas.getContext('2d')!;
    const rGrad = cCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
    rGrad.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
    rGrad.addColorStop(0.6, 'rgba(14, 116, 144, 0.12)');
    rGrad.addColorStop(1, 'rgba(6, 40, 62, 0)');
    cCtx.fillStyle = rGrad;
    cCtx.fillRect(0, 0, 256, 256);
    const causticTex = new THREE.CanvasTexture(causticCanvas);
    causticTex.colorSpace = THREE.SRGBColorSpace;
    const causticPlaneGeo = new THREE.PlaneGeometry(5.5, 3.8);
    const causticPlaneMat = new THREE.MeshBasicMaterial({
      map: causticTex,
      transparent: true,
      depthWrite: false,
    });
    const causticPlane = new THREE.Mesh(causticPlaneGeo, causticPlaneMat);
    causticPlane.rotation.x = -Math.PI / 2;
    causticPlane.position.set(0, -1.12, 0);
    scene.add(causticPlane);

    // 8. Rising Ocean Bubbles (InstancedMesh)
    const bubbleCount = 34;
    const bubbleGeo = new THREE.SphereGeometry(0.032, 10, 10);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff8ff,
      roughness: 0.08,
      metalness: 0.0,
      transparent: true,
      opacity: 0.45,
      clearcoat: 1.0,
    });
    const bubblesMesh = new THREE.InstancedMesh(bubbleGeo, bubbleMat, bubbleCount);
    bubblesMesh.frustumCulled = false;
    const bubbleData = Array.from({ length: bubbleCount }, (_, i) => ({
      x: ((i * 1.73) % 5.4) - 2.7,
      y: ((i * 0.91) % 3.2) - 1.5,
      z: ((i * 2.17) % 3.6) - 1.8,
      speed: 0.22 + (i % 5) * 0.07,
      scale: 0.55 + (i % 4) * 0.32,
      phase: i * 0.8,
    }));
    scene.add(bubblesMesh);

    // === 9. INTERACTIVE 3D HOTSPOT MARKERS ON DOLPHIN ===
    const hotspotCoreGeo = new THREE.SphereGeometry(0.062, 18, 18);
    const hotspotHaloGeo = new THREE.RingGeometry(0.08, 0.115, 24);
    const hotspotHitGeo = new THREE.SphereGeometry(0.22, 12, 12);
    const hotspotHitMat = new THREE.MeshBasicMaterial({ visible: false });

    const clickableProxies: THREE.Mesh[] = [];
    const hotspotVisuals: Array<{
      id: string;
      group: THREE.Group;
      coreMat: THREE.MeshStandardMaterial;
      haloMesh: THREE.Mesh;
      haloMat: THREE.MeshBasicMaterial;
    }> = [];

    DOLPHIN_3D_HOTSPOTS.forEach((h) => {
      const hGroup = new THREE.Group();
      hGroup.position.set(...h.position);

      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.9,
        roughness: 0.2,
        metalness: 0.1,
      });
      const coreMesh = new THREE.Mesh(hotspotCoreGeo, coreMat);
      hGroup.add(coreMesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      });
      const haloMesh = new THREE.Mesh(hotspotHaloGeo, haloMat);
      hGroup.add(haloMesh);

      // Larger invisible hit proxy on layer 1 for effortless click & touch
      const hitMesh = new THREE.Mesh(hotspotHitGeo, hotspotHitMat);
      hitMesh.layers.set(1);
      hitMesh.userData.hotspot = h;
      hGroup.add(hitMesh);
      clickableProxies.push(hitMesh);

      dolphinRoot.add(hGroup);
      hotspotVisuals.push({ id: h.id, group: hGroup, coreMat, haloMesh, haloMat });
    });

    // Raycaster restricted to layer 1
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverCheck = 0;

    const getNormalizedCoords = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownX;
      const dy = e.clientY - pointerDownY;
      // Only treat as click if pointer didn't drag to orbit
      if (dx * dx + dy * dy > 36) return;

      getNormalizedCoords(e.clientX, e.clientY);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableProxies, false);
      if (hits.length > 0) {
        const hotspot = hits[0].object.userData.hotspot as DolphinHotspot | undefined;
        if (hotspot) {
          setSelectedHotspotId(hotspot.id);
          onExploreRef.current(hotspot.id);
          playDiscoveryTone(soundMutedRef.current);
          cameraTransitionRef.current = {
            active: true,
            camPos: new THREE.Vector3(...hotspot.cameraOffset),
            targetPos: new THREE.Vector3(...hotspot.position),
          };
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;

      getNormalizedCoords(e.clientX, e.clientY);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableProxies, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // Pre-warm shaders on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ResizeObserver for crisp responsiveness
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(240, Math.floor(entry.contentRect.width));
        const h = Math.max(240, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop with Software-WebGL fence pacing
    let frameId = 0;
    let disposed = false;
    let swimTime = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      if (isSwimmingRef.current) {
        swimTime += delta;
      }

      // Gentle swimming buoyancy & tail undulation
      dolphinRoot.position.y = Math.sin(swimTime * 1.65) * 0.065;
      dolphinRoot.rotation.z = Math.sin(swimTime * 1.65 - 0.5) * 0.032;
      dolphinRoot.rotation.y = Math.sin(swimTime * 0.7) * 0.04;
      tailPivot.rotation.z = Math.sin(swimTime * 3.1) * 0.19;
      rightFlipper.rotation.z = -0.42 + Math.sin(swimTime * 1.65) * 0.05;
      leftFlipper.rotation.z = -0.42 + Math.sin(swimTime * 1.65) * 0.05;

      // Update rising bubbles
      for (let i = 0; i < bubbleCount; i++) {
        const b = bubbleData[i];
        if (isSwimmingRef.current) {
          b.y += b.speed * delta;
          if (b.y > 1.8) b.y = -1.4;
        }
        _bubbleDummy.position.set(
          b.x + Math.sin(swimTime * 1.2 + b.phase) * 0.05,
          b.y,
          b.z
        );
        _bubbleDummy.scale.setScalar(b.scale);
        _bubbleDummy.updateMatrix();
        bubblesMesh.setMatrixAt(i, _bubbleDummy.matrix);
      }
      bubblesMesh.instanceMatrix.needsUpdate = true;

      // Keep hotspot halos facing the camera + reflect selected/explored color
      const currentSelected = selectedIdRef.current;
      const currentExplored = exploredIdsRef.current;
      for (const hv of hotspotVisuals) {
        hv.haloMesh.lookAt(camera.position);
        const isSel = hv.id === currentSelected;
        const isExp = currentExplored.includes(hv.id);
        const scale = isSel ? 1.32 : 1.0;
        hv.group.scale.setScalar(scale);
        if (isSel) {
          hv.coreMat.color.setHex(0xffffff);
          hv.coreMat.emissive.setHex(0x14b8a6);
          hv.haloMat.color.setHex(0x5eead4);
          hv.haloMat.opacity = 0.95;
        } else if (isExp) {
          hv.coreMat.color.setHex(0x6ee7b7);
          hv.coreMat.emissive.setHex(0x059669);
          hv.haloMat.color.setHex(0x34d399);
          hv.haloMat.opacity = 0.78;
        } else {
          hv.coreMat.color.setHex(0xfef08a);
          hv.coreMat.emissive.setHex(0xf59e0b);
          hv.haloMat.color.setHex(0xfde047);
          hv.haloMat.opacity = 0.85;
        }
      }

      // Smooth damped camera transition when clicking a hotspot or reset
      if (cameraTransitionRef.current.active) {
        _camTargetPos.copy(cameraTransitionRef.current.camPos);
        _orbitTarget.copy(cameraTransitionRef.current.targetPos);
        const alpha = 1 - Math.exp(-5.5 * delta);
        camera.position.lerp(_camTargetPos, alpha);
        controls.target.lerp(_orbitTarget, alpha);
        if (
          camera.position.distanceTo(_camTargetPos) < 0.03 &&
          controls.target.distanceTo(_orbitTarget) < 0.02
        ) {
          cameraTransitionRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);

      bodyGeo.dispose();
      dorsalGeo.dispose();
      flipperGeo.dispose();
      tailGeo.dispose();
      eyeGeo.dispose();
      eyeRingGeo.dispose();
      glintGeo.dispose();
      blowholeGeo.dispose();
      causticPlaneGeo.dispose();
      bubbleGeo.dispose();
      hotspotCoreGeo.dispose();
      hotspotHaloGeo.dispose();
      hotspotHitGeo.dispose();

      skinTex.dispose();
      bgTex.dispose();
      causticTex.dispose();
      envRT.dispose();

      skinMat.dispose();
      finMat.dispose();
      eyeBallMat.dispose();
      eyeRingMat.dispose();
      glintMat.dispose();
      blowholeMat.dispose();
      causticPlaneMat.dispose();
      bubbleMat.dispose();
      hotspotHitMat.dispose();
      hotspotVisuals.forEach((hv) => {
        hv.coreMat.dispose();
        hv.haloMat.dispose();
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const isVocabSaved = savedVocab.includes(activeHotspot.vocabWord);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-teal-700">
            Interactive 3D Animal Explorer · {exploredHotspots.length} / {DOLPHIN_3D_HOTSPOTS.length}{' '}
            features discovered
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Explore the 3D Dolphin
          </h2>
          <p className="mt-1 text-sm font-medium text-slate-700">
            Drag to rotate the dolphin. Click the glowing points to discover its features.
          </p>
          <ArabicNote
            show={arabicSupport}
            text="اسحب لتدوير الدلفين ثلاثي الأبعاد، واضغط على النقاط المضيئة لاكتشاف أجزاء جسمه باللغة الإنجليزية."
            className="mt-1"
          />
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-pressed={soundMuted}
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
        >
          {soundMuted ? (
            <>
              <VolumeX className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Sound Muted</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </div>

      {/* 3D Viewport Container (Unobstructed center, compact bottom dock, NO backdrop-blur over WebGL) */}
      <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#083A57]">
        {webglUnavailable ? (
          <div className="flex h-[340px] flex-col items-center justify-center p-6 text-center text-white sm:h-[420px]">
            <Compass className="h-10 w-10 text-teal-300" aria-hidden="true" />
            <p className="mt-3 font-display text-lg font-bold">Interactive Dolphin Feature Guide</p>
            <p className="mt-1 max-w-md text-sm text-sky-100">
              3D WebGL is unavailable on this browser, so click any feature button below to explore
              the dolphin&apos;s body parts and descriptive vocabulary!
            </p>
          </div>
        ) : (
          <div
            ref={canvasMountRef}
            aria-label="Interactive 3D Dolphin Model. Drag to rotate, scroll or pinch to zoom, and click glowing points to inspect features."
            className="h-[340px] w-full select-none sm:h-[420px]"
          />
        )}

        {/* Top-left minimal hint label (solid rgba, zero backdrop-filter over WebGL) */}
        <div className="pointer-events-none absolute top-3 left-3 rounded-lg bg-[#052236]/85 px-3 py-1.5 text-xs font-medium text-sky-100">
          360° Drag · Scroll/Pinch to Zoom · Click Glowing Points
        </div>

        {/* Compact Bottom Dock (Solid dark surface, zero viewport center occlusion) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#06273E] px-3 py-2.5 sm:px-4">
          {/* Interactive Hotspot Quick Selectors */}
          <div
            role="group"
            aria-label="Dolphin 3D body part hotspots"
            className="flex flex-wrap items-center gap-1.5"
          >
            {DOLPHIN_3D_HOTSPOTS.map((h) => {
              const isSelected = h.id === activeHotspot.id;
              const isExplored = exploredHotspots.includes(h.id);
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => focusHotspot(h)}
                  className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-teal-500 text-slate-950'
                      : isExplored
                        ? 'bg-emerald-900/70 text-emerald-100 hover:bg-emerald-800/80'
                        : 'bg-white/10 text-sky-100 hover:bg-white/20'
                  }`}
                >
                  {isExplored && (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{h.label}</span>
                </button>
              );
            })}
          </div>

          {/* Camera & Swim Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => zoomControlRef.current?.(0.84)}
              aria-label="Zoom in"
              title="Zoom in"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sky-100 transition-colors hover:bg-white/20"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => zoomControlRef.current?.(1.18)}
              aria-label="Zoom out"
              title="Zoom out"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sky-100 transition-colors hover:bg-white/20"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsSwimming((prev) => !prev)}
              aria-label={isSwimming ? 'Pause swimming motion' : 'Play swimming motion'}
              title={isSwimming ? 'Pause swim' : 'Resume swim'}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sky-100 transition-colors hover:bg-white/20"
            >
              {isSwimming ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => resetViewRef.current?.()}
              aria-label="Reset 3D camera view"
              title="Reset view"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 text-xs font-semibold text-sky-100 transition-colors hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Selected Feature Vocabulary Discovery Card */}
      <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/50 p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {activeHotspot.label}
              </h3>
              <span className="text-xs font-semibold text-teal-800">
                Vocabulary: &ldquo;{activeHotspot.vocabWord}&rdquo;
              </span>
              <ArabicNote show={arabicSupport} text={activeHotspot.arabicLabel} />
            </div>

            <p className="text-sm font-semibold text-teal-950">
              Example: &ldquo;{activeHotspot.exampleSentence}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-slate-700">{activeHotspot.description}</p>
            <ArabicNote show={arabicSupport} text={activeHotspot.arabicDesc} className="mt-1" />
          </div>

          <button
            type="button"
            onClick={() => onToggleVocab(activeHotspot.vocabWord)}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
              isVocabSaved
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-teal-600 bg-white text-teal-900 hover:bg-teal-50'
            }`}
          >
            {isVocabSaved ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Saved to Word Bank</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Save &ldquo;{activeHotspot.vocabWord}&rdquo;</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
