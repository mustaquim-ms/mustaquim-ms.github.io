import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldCheck } from 'lucide-react';

interface DefenseGlobe3DProps {
  isDefcon: boolean;
}

interface LogEntry {
  id: number;
  time: string;
  status: 'ok' | 'warn' | 'block';
  message: string;
}

interface SentinelNode {
  name: string;
  lat: number;
  lon: number;
  role: 'primary' | 'edge';
}

const SENTINEL_NODES: SentinelNode[] = [
  { name: 'Dhaka HQ', lat: 23.81, lon: 90.41, role: 'primary' },
  { name: 'Singapore POP', lat: 1.35, lon: 103.82, role: 'edge' },
  { name: 'Riyadh Edge', lat: 24.71, lon: 46.67, role: 'edge' },
  { name: 'Frankfurt Mesh', lat: 50.11, lon: 8.68, role: 'edge' },
  { name: 'Ashburn Core', lat: 39.04, lon: -77.48, role: 'edge' },
  { name: 'Tokyo Relay', lat: 35.68, lon: 139.69, role: 'edge' },
];

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

export const DefenseGlobe3D: React.FC<DefenseGlobe3DProps> = ({ isDefcon }) => {
  const globeContainerRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const [metrics, setMetrics] = useState({ cpu: 14, ram: 42, net: 860 });
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 1, time: '21:14:02', status: 'ok', message: 'Entra ID Zero-Trust token assertion validated.' },
    { id: 2, time: '21:14:08', status: 'ok', message: "Intune baseline 'Sec_Hardening_V2' enforced on 520 nodes." },
    { id: 3, time: '21:14:15', status: 'block', message: 'SSH brute-force probe dropped from 185.220.101.4' },
    { id: 4, time: '21:14:22', status: 'warn', message: 'Core switch latency jitter +4ms on VLAN 10' },
  ]);

  const defconRef = useRef(isDefcon);
  useEffect(() => {
    defconRef.current = isDefcon;
  }, [isDefcon]);

  useEffect(() => {
    const logCandidates: { status: 'ok' | 'warn' | 'block'; message: string }[] = [
      { status: 'ok', message: 'Zero-Trust SAML assertion validated for admin session.' },
      { status: 'block', message: 'Malicious payload signature quarantined by EDR behavioral engine.' },
      { status: 'ok', message: 'Dual-WAN failover path verification: 100% packet integrity.' },
      { status: 'warn', message: 'Node-C4 acoustic harmonic delta +1.8dB monitored.' },
      { status: 'ok', message: 'Automated RCA generated for incident #4092 with zero loss.' },
      { status: 'block', message: 'Unauthorized USB mass storage probe blocked on Clinical Station 12.' },
      { status: 'ok', message: 'LSTM Autoencoder pipeline anomaly score nominal (0.014).' },
      { status: 'warn', message: 'TLS certificate expiry check: 42 days remaining on wildcard cert.' },
      { status: 'block', message: 'SYN flood burst suppressed at FortiGate edge layer.' },
    ];

    const timer = window.setInterval(() => {
      const candidate = logCandidates[Math.floor(Math.random() * logCandidates.length)];
      const now = new Date().toLocaleTimeString('en-US', { hour12: false });

      setLogs((prev) => {
        const next = [...prev, { id: Date.now(), time: now, status: candidate.status, message: candidate.message }];
        return next.length > 7 ? next.slice(next.length - 7) : next;
      });

      setMetrics({
        cpu: Math.floor(Math.random() * 15) + (defconRef.current ? 45 : 10),
        ram: Math.floor(Math.random() * 20) + (defconRef.current ? 65 : 35),
        net: Math.floor(Math.random() * 180) + (defconRef.current ? 1200 : 750),
      });
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const container = globeContainerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isSoftwareGl });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050a, 0.08);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 4.35;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const GLOBE_RADIUS = 1.42;

    // 1. Deep Obsidian Inner Core so back-face arcs have natural depth separation
    const coreGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 0.975, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x050912,
      transparent: true,
      opacity: 0.92,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // 2. Emerald Geodesic Lattice
    const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 26, 20);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x6ee7b7,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const globeMesh = new THREE.Mesh(sphereGeo, wireMat);
    globeGroup.add(globeMesh);

    // 3. Champagne Gold Vertex Starlight Lattice
    const pointsMat = new THREE.PointsMaterial({
      color: 0xe5c17a,
      size: 0.032,
      transparent: true,
      opacity: 0.7,
    });
    const pointsMesh = new THREE.Points(sphereGeo, pointsMat);
    globeGroup.add(pointsMesh);

    // 4. Dual Tilted Orbital Sentinel Rings
    const orbitGeoPrimary = new THREE.TorusGeometry(1.76, 0.008, 12, 96);
    const orbitMatPrimary = new THREE.MeshBasicMaterial({
      color: 0x6ee7b7,
      transparent: true,
      opacity: 0.42,
    });
    const orbitMeshPrimary = new THREE.Mesh(orbitGeoPrimary, orbitMatPrimary);
    orbitMeshPrimary.rotation.x = Math.PI / 2.8;
    orbitMeshPrimary.rotation.y = 0.28;
    globeGroup.add(orbitMeshPrimary);

    const orbitGeoSecondary = new THREE.TorusGeometry(1.88, 0.006, 12, 96);
    const orbitMatSecondary = new THREE.MeshBasicMaterial({
      color: 0xe5c17a,
      transparent: true,
      opacity: 0.28,
    });
    const orbitMeshSecondary = new THREE.Mesh(orbitGeoSecondary, orbitMatSecondary);
    orbitMeshSecondary.rotation.x = -Math.PI / 3.2;
    orbitMeshSecondary.rotation.y = -0.35;
    globeGroup.add(orbitMeshSecondary);

    // 5. Surface City/DC Node Beacons & Curved Geodesic Packet Arcs
    const nodeMeshes: THREE.Mesh[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const primaryNodeMat = new THREE.MeshBasicMaterial({ color: 0xe5c17a });
    const edgeNodeMat = new THREE.MeshBasicMaterial({ color: 0x6ee7b7 });

    const nodePositions = SENTINEL_NODES.map((node) => {
      const pos = latLonToVec3(node.lat, node.lon, GLOBE_RADIUS + 0.015);
      const marker = new THREE.Mesh(
        nodeGeo,
        node.role === 'primary' ? primaryNodeMat : edgeNodeMat,
      );
      marker.position.copy(pos);
      globeGroup.add(marker);
      nodeMeshes.push(marker);
      return pos;
    });

    // Curved Quadratic Bezier Arcs from Primary Hub (index 0) + cross-POP links
    const arcPairs: [number, number][] = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 5],
      [2, 3],
      [3, 4],
    ];

    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const arcMeshes: THREE.Line[] = [];
    const arcGeos: THREE.BufferGeometry[] = [];
    const arcMats: THREE.LineBasicMaterial[] = [];
    const pulsePackets: THREE.Mesh[] = [];
    const packetGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    arcPairs.forEach(([fromIdx, toIdx], idx) => {
      const start = nodePositions[fromIdx];
      const end = nodePositions[toIdx];
      const dist = start.distanceTo(end);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + 0.25 + dist * 0.22);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      arcCurves.push(curve);

      const pts = curve.getPoints(36);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? 0x6ee7b7 : 0xe5c17a,
        transparent: true,
        opacity: 0.58,
      });
      const line = new THREE.Line(geo, mat);
      globeGroup.add(line);
      arcGeos.push(geo);
      arcMats.push(mat);
      arcMeshes.push(line);

      const packet = new THREE.Mesh(packetGeo, packetMat);
      globeGroup.add(packet);
      pulsePackets.push(packet);
    });

    // Initial pleasing orientation facing Asia / EMEA
    globeGroup.rotation.y = -1.65;
    globeGroup.rotation.x = 0.22;

    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    const rotationVelocity = { x: 0, y: 0.0038 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      globeGroup.rotation.y += dx * 0.0075;
      globeGroup.rotation.x += dy * 0.0075;
      rotationVelocity.x = dy * 0.0018;
      rotationVelocity.y = dx * 0.0018;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const canvasDom = renderer.domElement;
    canvasDom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      disposed = true;
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    canvasDom.addEventListener('webglcontextlost', onContextLost);
    canvasDom.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let elapsed = 0;
    let disposed = false;
    const clock = new THREE.Clock();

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

    const animate = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      if (!isDragging && !prefersReduced) {
        globeGroup.rotation.y += rotationVelocity.y;
        globeGroup.rotation.x += rotationVelocity.x;
        const decay = Math.exp(-3 * delta);
        rotationVelocity.x *= decay;
        rotationVelocity.y = rotationVelocity.y * decay + 0.0032 * (1 - decay);
      }

      if (!prefersReduced) {
        orbitMeshPrimary.rotation.z += delta * 0.28;
        orbitMeshSecondary.rotation.z -= delta * 0.22;

        // Animate geodesic packets along curves
        arcCurves.forEach((curve, idx) => {
          const t = (elapsed * (0.28 + idx * 0.03) + idx * 0.17) % 1;
          pulsePackets[idx].position.copy(curve.getPointAt(t));
        });

        // Gentle pulse on beacons
        const pulseScale = 1 + Math.sin(elapsed * 3.2) * 0.18;
        nodeMeshes.forEach((m, idx) => {
          m.scale.setScalar(idx === 0 ? pulseScale * 1.15 : pulseScale);
        });
      }

      if (defconRef.current) {
        wireMat.color.setHex(0xfb7185);
        pointsMat.color.setHex(0xf97316);
        orbitMatPrimary.color.setHex(0xfb7185);
        orbitMatSecondary.color.setHex(0xf97316);
        primaryNodeMat.color.setHex(0xfb7185);
        edgeNodeMat.color.setHex(0xf97316);
        packetMat.color.setHex(0xfb7185);
        arcMats.forEach((m) => m.color.setHex(0xfb7185));
      } else {
        wireMat.color.setHex(0x6ee7b7);
        pointsMat.color.setHex(0xe5c17a);
        orbitMatPrimary.color.setHex(0x6ee7b7);
        orbitMatSecondary.color.setHex(0xe5c17a);
        primaryNodeMat.color.setHex(0xe5c17a);
        edgeNodeMat.color.setHex(0x6ee7b7);
        packetMat.color.setHex(0xf8fafc);
        arcMats.forEach((m, idx) => m.color.setHex(idx % 2 === 0 ? 0x6ee7b7 : 0xe5c17a));
      }

      renderer.render(scene, camera);
      if (prefersReduced) return;
      if (isSoftwareGl) afterDraw(animate);
      else frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      canvasDom.removeEventListener('mousedown', onMouseDown);
      canvasDom.removeEventListener('webglcontextlost', onContextLost);
      canvasDom.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      coreGeo.dispose();
      coreMat.dispose();
      sphereGeo.dispose();
      wireMat.dispose();
      pointsMat.dispose();
      orbitGeoPrimary.dispose();
      orbitMatPrimary.dispose();
      orbitGeoSecondary.dispose();
      orbitMatSecondary.dispose();
      nodeGeo.dispose();
      primaryNodeMat.dispose();
      edgeNodeMat.dispose();
      packetGeo.dispose();
      packetMat.dispose();
      arcGeos.forEach((g) => g.dispose());
      arcMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (container.contains(canvasDom)) {
        container.removeChild(canvasDom);
      }
    };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#070b14] border border-white/[0.08] rounded-3xl p-6 shadow-2xl overflow-hidden relative">
      {/* 3D WebGL Globe Area */}
      <div className="lg:col-span-5 relative h-[360px] bg-[#03050a] rounded-2xl border border-white/[0.08] flex items-center justify-center overflow-hidden">
        {!webglUnavailable ? (
          <div ref={globeContainerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        ) : (
          <div className="flex flex-col items-center justify-center p-6 text-center">
            <ShieldCheck className="w-10 h-10 text-[#6ee7b7] mb-3" />
            <div className="text-sm font-bold text-white">Active Defense Perimeter</div>
            <div className="text-xs text-slate-400 mt-1">6 Global Mesh POPs Nominal</div>
          </div>
        )}

        {/* Live Metrics Overlay (solid dark backing, no backdrop-blur over WebGL) */}
        <div className="absolute top-4 left-4 flex flex-col gap-1 font-mono text-xs tabular-nums z-10 pointer-events-none bg-[#03050a]/95 px-3.5 py-2.5 rounded-xl border border-white/10">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">CPU LOAD:</span>
            <span className={metrics.cpu > 40 ? 'text-[#fb7185] font-bold' : 'text-[#6ee7b7] font-bold'}>
              {metrics.cpu}%
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">MEM USAGE:</span>
            <span className="text-[#38bdf8] font-bold">{metrics.ram}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">THROUGHPUT:</span>
            <span className="text-[#e5c17a] font-bold">{metrics.net} Mbps</span>
          </div>
        </div>

        <div className="absolute bottom-3 right-3 text-xs text-slate-400 pointer-events-none">
          6 Geodesic POPs · Drag to orbit
        </div>
      </div>

      {/* Terminal Telemetry Feed */}
      <div className="lg:col-span-7 flex flex-col h-[360px] bg-[#03050a] rounded-2xl border border-white/[0.08] overflow-hidden font-mono text-xs">
        <div className="flex items-center justify-between px-4 py-3 bg-[#090e1a] border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>
            <span className="text-slate-400 ml-2">telemetry_feed@mustaquim:~</span>
          </div>
          <span className="text-[11px] text-[#6ee7b7] font-semibold">Perimeter Telemetry</span>
        </div>

        <div className="p-4 flex-1 flex flex-col justify-end space-y-2 overflow-hidden tabular-nums">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start gap-2 leading-relaxed">
              <span className="text-[#e5c17a] shrink-0">[{log.time}]</span>
              <span
                className={`font-bold uppercase shrink-0 ${
                  log.status === 'ok'
                    ? 'text-[#6ee7b7]'
                    : log.status === 'warn'
                    ? 'text-[#e5c17a]'
                    : 'text-[#fb7185]'
                }`}
              >
                [{log.status}]
              </span>
              <span className="text-slate-300 break-words">{log.message}</span>
            </div>
          ))}

          <div className="flex items-center gap-2 text-[#6ee7b7] pt-1">
            <span>root@bastion:~$</span>
            <span>_</span>
          </div>
        </div>
      </div>
    </div>
  );
};
