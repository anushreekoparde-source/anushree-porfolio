import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Hero3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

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

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xfefce8, 0.03);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Bright Sunny Studio Lighting (Warm Sun Yellow + Sky Blue)
    const ambientLight = new THREE.AmbientLight(0xfffbeb, 2.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfef08a, 1.9);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.3);
    rimLight.position.set(-6, -3, 2);
    scene.add(rimLight);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const cubeGeo = new THREE.BoxGeometry(0.38, 0.38, 0.38);
    const cubeEdgesGeo = new THREE.EdgesGeometry(cubeGeo);

    const yellowMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.22,
      metalness: 0.08,
      transparent: true,
      opacity: 0.94,
    });

    const warmGoldMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      roughness: 0.24,
      metalness: 0.08,
      transparent: true,
      opacity: 0.9,
    });

    const blueMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.25,
      metalness: 0.15,
      transparent: true,
      opacity: 0.85,
    });

    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.05,
      transparent: true,
      opacity: 0.94,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.45,
    });

    // Weight distribution: more happy yellow prisms + blue & white accents
    const materials = [yellowMat, warmGoldMat, blueMat, yellowMat, whiteMat, yellowMat, blueMat];

    const monolithCoords = [
      [-2.6, 1.5, -1.2],
      [2.6, -1.3, -1.0],
      [-2.1, -1.9, 0.0],
      [2.2, 1.9, 0.3],
      [0.3, 2.5, -1.4],
      [-1.3, 0.7, -2.0],
      [1.7, -2.1, -1.5],
    ];

    const monoliths: { group: THREE.Group; basePos: THREE.Vector3; rotSpeed: THREE.Vector3; speed: number }[] = [];

    monolithCoords.forEach((coord, i) => {
      const g = new THREE.Group();
      const mesh = new THREE.Mesh(cubeGeo, materials[i % materials.length]);
      const wire = new THREE.LineSegments(cubeEdgesGeo, edgeMat);
      g.add(mesh);
      g.add(wire);
      g.position.set(coord[0], coord[1], coord[2]);
      g.rotation.set(i * 0.4, i * 0.7, i * 0.2);

      const scale = 0.72 + (i % 3) * 0.22;
      g.scale.setScalar(scale);

      masterGroup.add(g);
      monoliths.push({
        group: g,
        basePos: new THREE.Vector3(coord[0], coord[1], coord[2]),
        rotSpeed: new THREE.Vector3(0.0025 + i * 0.0015, 0.004 + i * 0.001, 0.0015),
        speed: 0.55 + i * 0.14,
      });
    });

    // Subtle Warm Sun-Gold & Soft Blue Horizon Grid
    const gridHelper = new THREE.GridHelper(16, 28, 0xfde047, 0xdbeafe);
    gridHelper.position.set(0, -2.9, -2.2);
    gridHelper.rotation.x = 0.22;
    scene.add(gridHelper);

    let targetX = 0;
    let targetY = 0;
    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = nx * 0.35;
      targetY = ny * 0.2;
    };
    window.addEventListener('pointermove', handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 60);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 60);
      }
    }

    const animate = () => {
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX * 0.9, 2.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY * 0.7, 2.5, delta);
      camera.lookAt(0, 0, 0);

      monoliths.forEach((m) => {
        m.group.rotation.x += m.rotSpeed.x;
        m.group.rotation.y += m.rotSpeed.y;
        m.group.position.y = m.basePos.y + Math.sin(elapsed * m.speed) * 0.06;
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      if (isSoftwareGl) {
        window.clearTimeout(frameId);
      } else {
        window.cancelAnimationFrame(frameId);
      }
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
    />
  );
};
