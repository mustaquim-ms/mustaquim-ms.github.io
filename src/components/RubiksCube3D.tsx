import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { soundFx } from '../utils/audio';
import { calculateCubeExpansion } from '../utils/math';
import { RotateCw, Sparkles, Layers, RefreshCw, Zap } from 'lucide-react';

interface RubiksCube3DProps {
  scrollY: number;
}

export const RubiksCube3D: React.FC<RubiksCube3DProps> = ({ scrollY }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [cubeState, setCubeState] = useState<number>(0);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [webglReady, setWebglReady] = useState<boolean>(true);

  const stateRef = useRef({
    cubeState: 0,
    isAutoRotating: true,
    scrollY: 0,
    targetDistance: 1.05,
    currentDistance: 1.05,
    pointerDown: false,
    prevPointer: { x: 0, y: 0 },
    rotationVel: { x: 0.002, y: 0.004 },
    manualRotation: { x: 0.38, y: 0.58 },
  });

  useEffect(() => {
    stateRef.current.cubeState = cubeState;
    const { distance } = calculateCubeExpansion(cubeState);
    stateRef.current.targetDistance = distance;
  }, [cubeState]);

  useEffect(() => {
    stateRef.current.isAutoRotating = isAutoRotating;
  }, [isAutoRotating]);

  useEffect(() => {
    stateRef.current.scrollY = scrollY;
  }, [scrollY]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point Studio Lighting + Cool/Warm Contrast
    const hemiLight = new THREE.HemisphereLight(0x9be7ff, 0x050914, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfef3c7, 1.9);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x00f0ff, 1.5);
    fillLight.position.set(-6, -4, 4);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x7ed957, 2.2, 22);
    rimLight.position.set(0, 5, -5);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Quantum Reactor Core
    const coreGeo = new THREE.IcosahedronGeometry(0.54, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x7ed957,
      emissive: 0x7ed957,
      emissiveIntensity: 1.35,
      roughness: 0.18,
      metalness: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const ringGeo1 = new THREE.TorusGeometry(0.86, 0.022, 16, 64);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.6,
      roughness: 0.25,
      metalness: 0.9,
      transparent: true,
      opacity: 0.78,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.06, 0.02, 16, 64);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xb026ff,
      emissive: 0xb026ff,
      emissiveIntensity: 0.5,
      roughness: 0.25,
      metalness: 0.9,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 2;
    rootGroup.add(ring2);

    // PBR Materials for Exterior Faces
    const faceColors = [
      0xffb423, // Right (+X): Tactical Amber
      0xb026ff, // Left (-X): Electric Violet
      0xf8fafc, // Top (+Y): Brushed Silver
      0x111a2e, // Bottom (-Y): Deep Anodized Slate
      0x7ed957, // Front (+Z): Cyber Emerald
      0x00f0ff, // Back (-Z): Neon Cyan
    ];

    const materials = faceColors.map(
      (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.24,
          metalness: 0.55,
          clearcoat: 0.85,
          clearcoatRoughness: 0.15,
        }),
    );

    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x060a14,
      roughness: 0.72,
      metalness: 0.88,
    });

    const cubeletSize = 0.64;
    const spacing = 0.72;
    const cubeletGeo = new THREE.BoxGeometry(cubeletSize, cubeletSize, cubeletSize);
    const edgeGeo = new THREE.EdgesGeometry(cubeletGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.34,
    });

    interface CubeletData {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      baseZ: number;
    }

    const cubelets: CubeletData[] = [];

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (x === 0 && y === 0 && z === 0) continue;

          const cubeletMats = [
            x === 1 ? materials[0] : innerMaterial,
            x === -1 ? materials[1] : innerMaterial,
            y === 1 ? materials[2] : innerMaterial,
            y === -1 ? materials[3] : innerMaterial,
            z === 1 ? materials[4] : innerMaterial,
            z === -1 ? materials[5] : innerMaterial,
          ];

          const cubelet = new THREE.Mesh(cubeletGeo, cubeletMats);
          const wire = new THREE.LineSegments(edgeGeo, edgeMat);
          cubelet.add(wire);

          cubelet.position.set(x * spacing, y * spacing, z * spacing);
          rootGroup.add(cubelet);

          cubelets.push({
            mesh: cubelet,
            baseX: x * spacing,
            baseY: y * spacing,
            baseZ: z * spacing,
          });
        }
      }
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerStartPos = { x: 0, y: 0 };
    let wasDragged = false;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      stateRef.current.pointerDown = true;
      stateRef.current.prevPointer = { x: clientX, y: clientY };
      pointerStartPos = { x: clientX, y: clientY };
      wasDragged = false;
      setIsDragging(true);
      soundFx.playTick(950, 0.02);
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!stateRef.current.pointerDown) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (
        Math.hypot(clientX - pointerStartPos.x, clientY - pointerStartPos.y) > 5
      ) {
        wasDragged = true;
      }

      const deltaX = clientX - stateRef.current.prevPointer.x;
      const deltaY = clientY - stateRef.current.prevPointer.y;

      stateRef.current.manualRotation.y += deltaX * 0.008;
      stateRef.current.manualRotation.x += deltaY * 0.008;
      stateRef.current.rotationVel = { x: deltaY * 0.002, y: deltaX * 0.002 };

      stateRef.current.prevPointer = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      stateRef.current.pointerDown = false;
      setIsDragging(false);
    };

    const domElement = renderer.domElement;
    const onCanvasClick = () => {
      if (wasDragged) return;
      setCubeState((prev) => {
        const next = (prev + 1) % 4;
        soundFx.playCubeTransform(next);
        return next;
      });
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    const onContextRestored = () => {
      setWebglReady(true);
    };

    domElement.addEventListener('webglcontextlost', onContextLost);
    domElement.addEventListener('webglcontextrestored', onContextRestored);
    domElement.addEventListener('mousedown', onPointerDown);
    domElement.addEventListener('click', onCanvasClick);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    domElement.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      const ref = stateRef.current;
      ref.currentDistance = THREE.MathUtils.damp(
        ref.currentDistance,
        ref.targetDistance,
        6,
        delta,
      );

      const dist = ref.currentDistance;
      const state = ref.cubeState;

      for (let idx = 0; idx < cubelets.length; idx++) {
        const c = cubelets[idx];
        let posX = c.baseX * dist;
        let posY = c.baseY * dist;
        let posZ = c.baseZ * dist;

        if (state === 2) {
          const sliceAngle = Math.sin(elapsed * 3 + c.baseY) * 0.36;
          posX += Math.cos(elapsed * 2 + idx) * 0.07;
          posZ += Math.sin(elapsed * 2 + idx) * 0.07;
          c.mesh.rotation.y = THREE.MathUtils.damp(c.mesh.rotation.y, sliceAngle, 8, delta);
        } else if (state === 3) {
          posY += Math.sin(elapsed * 2 + idx * 0.5) * 0.11;
          c.mesh.rotation.x = THREE.MathUtils.damp(c.mesh.rotation.x, Math.sin(elapsed + idx) * 0.2, 8, delta);
          c.mesh.rotation.z = THREE.MathUtils.damp(c.mesh.rotation.z, Math.cos(elapsed + idx) * 0.2, 8, delta);
        } else {
          c.mesh.rotation.x = THREE.MathUtils.damp(c.mesh.rotation.x, 0, 8, delta);
          c.mesh.rotation.y = THREE.MathUtils.damp(c.mesh.rotation.y, 0, 8, delta);
          c.mesh.rotation.z = THREE.MathUtils.damp(c.mesh.rotation.z, 0, 8, delta);
        }

        c.mesh.position.set(posX, posY, posZ);
      }

      const coreScale = 1 + Math.sin(elapsed * 3.8) * 0.08;
      coreMesh.scale.set(coreScale, coreScale, coreScale);
      coreMesh.rotation.y += delta * 0.6;
      ring1.rotation.z += delta * 1.1;
      ring1.rotation.x += delta * 0.6;
      ring2.rotation.y += delta * 0.9;

      if (!ref.pointerDown) {
        if (ref.isAutoRotating) {
          ref.manualRotation.y += delta * 0.32;
          ref.manualRotation.x += Math.sin(elapsed * 0.6) * delta * 0.06;
        }
        ref.manualRotation.y += ref.rotationVel.y;
        ref.manualRotation.x += ref.rotationVel.x;
        const decay = Math.exp(-4 * delta);
        ref.rotationVel.x *= decay;
        ref.rotationVel.y *= decay;
      }

      const scrollTilt = ref.scrollY * 0.0012;
      rootGroup.rotation.x = ref.manualRotation.x + scrollTilt;
      rootGroup.rotation.y = ref.manualRotation.y + ref.scrollY * 0.0018;

      if (state === 1) {
        coreMat.color.setHex(0xffb423);
        coreMat.emissive.setHex(0xffb423);
      } else if (state === 2) {
        coreMat.color.setHex(0x00ff88);
        coreMat.emissive.setHex(0x00ff88);
      } else if (state === 3) {
        coreMat.color.setHex(0xb026ff);
        coreMat.emissive.setHex(0xb026ff);
      } else {
        coreMat.color.setHex(0x7ed957);
        coreMat.emissive.setHex(0x7ed957);
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      domElement.removeEventListener('webglcontextlost', onContextLost);
      domElement.removeEventListener('webglcontextrestored', onContextRestored);
      domElement.removeEventListener('mousedown', onPointerDown);
      domElement.removeEventListener('click', onCanvasClick);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElement.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);

      cubeletGeo.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      materials.forEach((m) => m.dispose());
      innerMaterial.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, []);

  const stateLabels = [
    { label: 'Solved Core', desc: 'Compact Defense Matrix', icon: RefreshCw },
    { label: 'Exploded Matrix', desc: 'Quantum Core Exposed', icon: Layers },
    { label: 'Hyperdrive Spin', desc: 'Kinetic Warp Rotation', icon: Zap },
    { label: 'Holo Field', desc: 'Decoupled Flux Lattice', icon: Sparkles },
  ];

  const currentInfo = stateLabels[cubeState];

  return (
    <div className="relative flex flex-col items-center justify-center select-none w-full max-w-[420px]">
      {webglReady ? (
        <div
          ref={mountRef}
          className={`w-[320px] sm:w-[380px] h-[320px] sm:h-[380px] cursor-grab active:cursor-grabbing transition-transform duration-300 relative ${
            isDragging ? 'scale-105' : 'hover:scale-[1.02]'
          }`}
          title="Drag to spin, Click to cycle cube mode"
          data-testid="rubiks-cube-canvas"
        />
      ) : (
        <div className="w-[320px] sm:w-[380px] h-[320px] sm:h-[380px] rounded-2xl border border-[#00F0FF]/20 bg-[#050914] flex flex-col items-center justify-center p-6 text-center">
          <img
            src="/src/assets/images/og_portfolio_banner_1797276337478.jpg"
            alt="3D Modular Core Preview"
            className="w-full h-56 object-cover rounded-xl mb-3"
          />
          <span className="font-mono text-xs text-slate-400">
            Zero-Trust Modular Geometry Core
          </span>
        </div>
      )}

      {/* Interactive Controls Dock below viewport */}
      <div className="w-full flex flex-col items-center gap-3 -mt-2 z-10 px-4">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <currentInfo.icon className="w-3.5 h-3.5 text-[#6ee7b7]" />
          <span className="text-white font-semibold">{currentInfo.label}</span>
          <span className="text-slate-600">·</span>
          <span className="text-slate-400">{currentInfo.desc}</span>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#070b14]/95 border border-white/10 rounded-full shadow-xl">
          {[0, 1, 2, 3].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setCubeState(s);
                soundFx.playCubeTransform(s);
              }}
              className={`px-3 py-1 text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                cubeState === s
                  ? 'bg-[#6ee7b7] text-[#03050a] font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
              title={stateLabels[s].desc}
            >
              Mode {s + 1}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setIsAutoRotating(!isAutoRotating);
              soundFx.playTick(1100, 0.02);
            }}
            className={`p-1.5 rounded-full text-xs transition-colors cursor-pointer ${
              isAutoRotating
                ? 'text-[#e5c17a] bg-[#e5c17a]/10'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title={isAutoRotating ? 'Pause rotation' : 'Resume rotation'}
            aria-label={isAutoRotating ? 'Pause cube rotation' : 'Resume cube rotation'}
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="text-xs text-slate-500 text-center">
          Click cube to transform · Drag to inspect 360°
        </div>
      </div>
    </div>
  );
};
