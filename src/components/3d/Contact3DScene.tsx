import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Contact3DScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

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

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 0, 4.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xfffbeb, 2.1);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfef08a, 2.0);
    keyLight.position.set(3, 4, 3);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x60a5fa, 1.3);
    fillLight.position.set(-3, -2, -1);
    scene.add(fillLight);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Warm Golden Yellow Wireframe Outer Shell
    const icosaGeo = new THREE.IcosahedronGeometry(0.92, 1);
    const wireMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      roughness: 0.2,
      metalness: 0.2,
      wireframe: true,
    });
    const icosaMesh = new THREE.Mesh(icosaGeo, wireMat);
    mainGroup.add(icosaMesh);

    // 2. Royal Blue Inner Core
    const innerGeo = new THREE.OctahedronGeometry(0.45, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.15,
      roughness: 0.25,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerMesh);

    // 3. Sunny Yellow Coordinate Axes
    const axisMat = new THREE.LineBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.8 });
    const lineGeo1 = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-1.45, 0, 0),
      new THREE.Vector3(1.45, 0, 0),
    ]);
    const line1 = new THREE.Line(lineGeo1, axisMat);
    mainGroup.add(line1);

    const lineGeo2 = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -1.45, 0),
      new THREE.Vector3(0, 1.45, 0),
    ]);
    const line2 = new THREE.Line(lineGeo2, axisMat);
    mainGroup.add(line2);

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
      const elapsed = clock.getElapsedTime();

      mainGroup.rotation.y = elapsed * 0.22;
      mainGroup.rotation.x = elapsed * 0.14;
      innerMesh.rotation.y = -elapsed * 0.35;
      innerMesh.rotation.z = elapsed * 0.25;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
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
      className="w-full h-48 sm:h-56 flex items-center justify-center pointer-events-none"
    />
  );
};
