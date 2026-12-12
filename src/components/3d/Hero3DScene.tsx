import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import avatarImgSrc from '@/src/assets/images/anushree_3d_avatar_1793444763879.jpg';
import { soundAmbiance } from '@/src/utils/soundAmbiance';

interface Hero3DSceneProps {
  onInteract?: () => void;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({ onInteract }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Detect software WebGL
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

    // 2. Scene setup with dark luxury atmosphere
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0b12, 0.038);

    // 3. Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.4, 4.8);

    // 4. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 5. Environment Map
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      pmremGenerator.dispose();
    } catch (e) {
      console.warn('RoomEnvironment fallback', e);
    }

    // 6. Lights with Dramatic Violet & Purple Rim Lighting
    const hemiLight = new THREE.HemisphereLight(0x2a1b4e, 0x0b0b12, 1.2);
    scene.add(hemiLight);

    // Key front light - crisp moonlight white
    const keyLight = new THREE.DirectionalLight(0xf5f3fa, 1.6);
    keyLight.position.set(3, 6, 4);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.shadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Dramatic Violet Rim Light (Left-Back)
    const violetRimLight = new THREE.PointLight(0x9b72f2, 4.5, 12);
    violetRimLight.position.set(-3.5, 3.2, -1.8);
    scene.add(violetRimLight);

    // Electric Purple Accent Light (Right-Front)
    const neonPurpleLight = new THREE.PointLight(0x6d5dfb, 3.2, 10);
    neonPurpleLight.position.set(3, 1, 2.2);
    scene.add(neonPurpleLight);

    // Under-glow spotlight
    const underGlow = new THREE.PointLight(0xc5a7ff, 2.0, 6);
    underGlow.position.set(0, -1.2, 0.8);
    scene.add(underGlow);

    // 7. Ground - Dark Obsidian Platform
    const groundGeo = new THREE.CylinderGeometry(6, 7, 0.5, 32);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0f0e1a,
      roughness: 0.5,
      metalness: 0.7,
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.position.y = -1.5;
    groundMesh.receiveShadow = !isSoftwareGl;
    scene.add(groundMesh);

    // Soft radial contact shadow
    const contactShadowGeo = new THREE.PlaneGeometry(2.6, 2.6);
    const contactShadowCanvas = document.createElement('canvas');
    contactShadowCanvas.width = 128;
    contactShadowCanvas.height = 128;
    const ctx = contactShadowCanvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
    grad.addColorStop(0.5, 'rgba(109, 93, 251, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(contactShadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(contactShadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.18;
    scene.add(shadowMesh);

    // 8. Sleek Dark Volumetric Nebula Clouds
    const cloudGroup = new THREE.Group();
    const cloudGeo = new THREE.SphereGeometry(1, 14, 14);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0x1b1a29,
      emissive: 0x2e1b5b,
      emissiveIntensity: 0.2,
      roughness: 0.8,
      metalness: 0.2,
      transparent: true,
      opacity: 0.45,
    });

    const createSingleCloud = (x: number, y: number, z: number, scale: number) => {
      const g = new THREE.Group();
      const parts = [
        { pos: [0, 0, 0], s: 0.8 },
        { pos: [0.55, -0.1, 0.1], s: 0.65 },
        { pos: [-0.55, -0.1, -0.1], s: 0.6 },
        { pos: [0.2, 0.35, 0], s: 0.55 },
      ];
      parts.forEach((p) => {
        const m = new THREE.Mesh(cloudGeo, cloudMat);
        m.position.set(p.pos[0], p.pos[1], p.pos[2]);
        m.scale.setScalar(p.s);
        g.add(m);
      });
      g.position.set(x, y, z);
      g.scale.setScalar(scale);
      return g;
    };

    const clouds = [
      createSingleCloud(-3.8, 2.4, -3.5, 1.0),
      createSingleCloud(3.6, 2.7, -4, 1.2),
      createSingleCloud(0.3, 3.6, -5, 1.5),
    ];
    clouds.forEach((c) => cloudGroup.add(c));
    scene.add(cloudGroup);

    // 9. Floating Luminous Stardust & Micro-Particles (Violet & White)
    const particleCount = 75;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x9b72f2); // Primary violet
    const color2 = new THREE.Color(0xc5a7ff); // Neon highlight
    const color3 = new THREE.Color(0x6d5dfb); // Secondary accent

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 1] = (Math.random() - 0.2) * 5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 6;

      const pickColor = i % 3 === 0 ? color1 : i % 3 === 1 ? color2 : color3;
      particleColors[i * 3] = pickColor.r;
      particleColors[i * 3 + 1] = pickColor.g;
      particleColors[i * 3 + 2] = pickColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    scene.add(particleField);

    // 10. Subtle Glowing Violet Butterflies with Articulated Flapping
    const butterflyGroup = new THREE.Group();
    const createGlowingButterfly = (glowColor: number) => {
      const b = new THREE.Group();
      // Body
      const bBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.14, 8),
        new THREE.MeshStandardMaterial({ color: 0x151522, metalness: 0.9, roughness: 0.1 })
      );
      bBody.rotation.x = Math.PI / 2;
      b.add(bBody);

      // Wing Shape
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, 0);
      wingShape.quadraticCurveTo(0.12, 0.16, 0.14, 0.08);
      wingShape.quadraticCurveTo(0.16, -0.04, 0.06, -0.08);
      wingShape.quadraticCurveTo(0, -0.05, 0, 0);

      const wingGeo = new THREE.ShapeGeometry(wingShape);
      const wingMat = new THREE.MeshStandardMaterial({
        color: glowColor,
        emissive: glowColor,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.88,
      });

      const leftWing = new THREE.Mesh(wingGeo, wingMat);
      leftWing.position.x = 0.01;
      const rightWing = new THREE.Mesh(wingGeo, wingMat);
      rightWing.scale.x = -1;
      rightWing.position.x = -0.01;

      b.add(leftWing);
      b.add(rightWing);

      return { group: b, leftWing, rightWing };
    };

    const butterfliesData = [
      { ...createGlowingButterfly(0x9b72f2), radius: 2.3, speed: 0.7, yOffset: 0.5, phase: 0 },
      { ...createGlowingButterfly(0xc5a7ff), radius: 1.9, speed: -0.9, yOffset: 1.3, phase: 2.2 },
      { ...createGlowingButterfly(0x6d5dfb), radius: 2.5, speed: 0.6, yOffset: 0.9, phase: 4.1 },
    ];
    butterfliesData.forEach((bd) => butterflyGroup.add(bd.group));
    scene.add(butterflyGroup);

    // 11. ANUSHREE 3D AVATAR RIG & DARK PEDESTAL
    const avatarMasterGroup = new THREE.Group();
    avatarMasterGroup.position.set(0, -0.15, 0);

    // Obsidian Pedestal Cylinder
    const pedestalGeo = new THREE.CylinderGeometry(1.2, 1.35, 0.22, 40);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x151522,
      roughness: 0.2,
      metalness: 0.85,
    });
    const pedestalMesh = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestalMesh.position.y = -1.1;
    pedestalMesh.receiveShadow = !isSoftwareGl;
    avatarMasterGroup.add(pedestalMesh);

    // Neon Violet Glowing Torus Ring
    const rimTorusGeo = new THREE.TorusGeometry(1.28, 0.035, 16, 60);
    const rimTorusMat = new THREE.MeshStandardMaterial({
      color: 0x9b72f2,
      emissive: 0x6d5dfb,
      emissiveIntensity: 1.5,
      roughness: 0.1,
      metalness: 0.9,
    });
    const rimTorus = new THREE.Mesh(rimTorusGeo, rimTorusMat);
    rimTorus.rotation.x = Math.PI / 2;
    rimTorus.position.y = -1.0;
    avatarMasterGroup.add(rimTorus);

    // Inner Cyber Accent Ring
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.0, 0.015, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0xc5a7ff })
    );
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = -0.99;
    avatarMasterGroup.add(innerRing);

    // 3D Avatar Display Frame
    const textureLoader = new THREE.TextureLoader();
    const avatarTex = textureLoader.load(avatarImgSrc);
    avatarTex.colorSpace = THREE.SRGBColorSpace;
    avatarTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const frameGroup = new THREE.Group();
    frameGroup.position.y = 0.5;

    // Curved Portrait Panel
    const portraitGeo = new THREE.PlaneGeometry(1.65, 2.05, 32, 32);
    const pPos = portraitGeo.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      const px = pPos.getX(i);
      pPos.setZ(i, -Math.pow(px, 2) * 0.1);
    }
    portraitGeo.computeVertexNormals();

    const portraitMat = new THREE.MeshStandardMaterial({
      map: avatarTex,
      roughness: 0.35,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.castShadow = !isSoftwareGl;
    portraitMesh.receiveShadow = !isSoftwareGl;
    frameGroup.add(portraitMesh);

    // Premium Dark Beveled Obsidian Frame
    const frameBorderShape = new THREE.Shape();
    const w = 0.9;
    const h = 1.1;
    const r = 0.15;
    frameBorderShape.moveTo(-w + r, -h);
    frameBorderShape.lineTo(w - r, -h);
    frameBorderShape.quadraticCurveTo(w, -h, w, -h + r);
    frameBorderShape.lineTo(w, h - r);
    frameBorderShape.quadraticCurveTo(w, h, w - r, h);
    frameBorderShape.lineTo(-w + r, h);
    frameBorderShape.quadraticCurveTo(-w, h, -w, h - r);
    frameBorderShape.lineTo(-w, -h + r);
    frameBorderShape.quadraticCurveTo(-w, -h, -w + r, -h);

    const holeShape = new THREE.Path();
    const hw = 0.82;
    const hh = 1.02;
    holeShape.moveTo(-hw + r, -hh);
    holeShape.lineTo(hw - r, -hh);
    holeShape.quadraticCurveTo(hw, -hh, hw, -hh + r);
    holeShape.lineTo(hw, hh - r);
    holeShape.quadraticCurveTo(hw, hh, hw - r, hh);
    holeShape.lineTo(-hw + r, hh);
    holeShape.quadraticCurveTo(-hw, hh, -hw, hh - r);
    holeShape.lineTo(-hw, -hh + r);
    holeShape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
    frameBorderShape.holes.push(holeShape);

    const borderGeo = new THREE.ExtrudeGeometry(frameBorderShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
    const borderMat = new THREE.MeshStandardMaterial({
      color: 0x1b1a29,
      roughness: 0.2,
      metalness: 0.85,
    });
    const borderMesh = new THREE.Mesh(borderGeo, borderMat);
    borderMesh.position.z = 0.02;
    frameGroup.add(borderMesh);

    // Glowing Violet Corner Accents
    const cornerMat = new THREE.MeshBasicMaterial({ color: 0x9b72f2 });
    const cornerGeo = new THREE.BoxGeometry(0.12, 0.02, 0.12);

    const c1 = new THREE.Mesh(cornerGeo, cornerMat);
    c1.position.set(-0.85, 1.05, 0.08);
    frameGroup.add(c1);

    const c2 = new THREE.Mesh(cornerGeo, cornerMat);
    c2.position.set(0.85, 1.05, 0.08);
    frameGroup.add(c2);

    const c3 = new THREE.Mesh(cornerGeo, cornerMat);
    c3.position.set(-0.85, -1.05, 0.08);
    frameGroup.add(c3);

    const c4 = new THREE.Mesh(cornerGeo, cornerMat);
    c4.position.set(0.85, -1.05, 0.08);
    frameGroup.add(c4);

    avatarMasterGroup.add(frameGroup);

    // 12. Floating 3D Laptop with Glowing Code Terminal
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -0.65, 0.7);
    laptopGroup.rotation.x = 0.15;

    // Matte Dark Titanium Base
    const laptopBaseMat = new THREE.MeshStandardMaterial({
      color: 0x151522,
      roughness: 0.2,
      metalness: 0.9,
    });
    const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.025, 0.45), laptopBaseMat);
    laptopGroup.add(laptopBase);

    // Screen
    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 0.015, -0.22);
    screenGroup.rotation.x = -0.35;

    const screenLid = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.02), laptopBaseMat);
    screenLid.position.set(0, 0.225, 0);
    screenGroup.add(screenLid);

    // Dark Cyber Code Canvas Texture
    const codeCanvas = document.createElement('canvas');
    codeCanvas.width = 256;
    codeCanvas.height = 160;
    const cCtx = codeCanvas.getContext('2d')!;
    cCtx.fillStyle = '#0b0b12';
    cCtx.fillRect(0, 0, 256, 160);
    cCtx.fillStyle = '#9b72f2';
    cCtx.font = 'bold 12px monospace';
    cCtx.fillText('// Anushree Koparde | Dev', 14, 25);
    cCtx.fillStyle = '#c5a7ff';
    cCtx.fillText('const profile = {', 14, 45);
    cCtx.fillStyle = '#f5f3fa';
    cCtx.fillText('  stack: "React • 3D • Python",', 14, 65);
    cCtx.fillStyle = '#6d5dfb';
    cCtx.fillText('  vision: "High-Impact Engineering",', 14, 85);
    cCtx.fillStyle = '#c5a7ff';
    cCtx.fillText('};', 14, 105);
    cCtx.fillStyle = '#38bdf8';
    cCtx.fillText('await deployReality();', 14, 130);

    const codeTex = new THREE.CanvasTexture(codeCanvas);
    codeTex.colorSpace = THREE.SRGBColorSpace;
    const screenDisplay = new THREE.Mesh(
      new THREE.PlaneGeometry(0.64, 0.39),
      new THREE.MeshBasicMaterial({ map: codeTex })
    );
    screenDisplay.position.set(0, 0.225, 0.012);
    screenGroup.add(screenDisplay);

    laptopGroup.add(screenGroup);
    avatarMasterGroup.add(laptopGroup);

    // Orbiting Dark Glass Tech Badges
    const badgeGroup = new THREE.Group();
    const badgesData = [
      { text: '<React />', color: '#9B72F2', angle: 0, rad: 1.4, y: 0.4 },
      { text: '{TypeScript}', color: '#6D5DFB', angle: 1.6, rad: 1.35, y: 0.9 },
      { text: 'Python ⚡', color: '#C5A7FF', angle: 3.2, rad: 1.45, y: 0.2 },
      { text: 'Three.js 3D', color: '#9B72F2', angle: 4.8, rad: 1.3, y: 0.7 },
    ];

    const badgeMeshes: { group: THREE.Group; baseAngle: number; rad: number; y: number }[] = [];

    badgesData.forEach((b) => {
      const bG = new THREE.Group();
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 180;
      bCanvas.height = 64;
      const bc = bCanvas.getContext('2d')!;
      bc.fillStyle = 'rgba(21, 21, 34, 0.92)';
      bc.beginPath();
      bc.roundRect(4, 4, 172, 56, 28);
      bc.fill();
      bc.lineWidth = 2.5;
      bc.strokeStyle = b.color;
      bc.stroke();

      bc.fillStyle = '#F5F3FA';
      bc.font = 'bold 20px system-ui, sans-serif';
      bc.textAlign = 'center';
      bc.textBaseline = 'middle';
      bc.fillText(b.text, 90, 32);

      const bTex = new THREE.CanvasTexture(bCanvas);
      bTex.colorSpace = THREE.SRGBColorSpace;
      const bPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.55, 0.2),
        new THREE.MeshBasicMaterial({ map: bTex, transparent: true, side: THREE.DoubleSide })
      );
      bG.add(bPlane);
      badgeGroup.add(bG);
      badgeMeshes.push({ group: bG, baseAngle: b.angle, rad: b.rad, y: b.y });
    });
    avatarMasterGroup.add(badgeGroup);

    scene.add(avatarMasterGroup);

    // 13. Interactive pointer tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      mouse.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove);

    // 14. Responsive Resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    // 15. Animation Loop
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

      // Smooth mouse damping
      mouse.x = THREE.MathUtils.damp(mouse.x, mouse.targetX, 4, delta);
      mouse.y = THREE.MathUtils.damp(mouse.y, mouse.targetY, 4, delta);

      // Camera parallax tilt
      camera.position.x = mouse.x * 0.45;
      camera.position.y = 1.4 + mouse.y * 0.25;
      camera.lookAt(0, 0.4, 0);

      // Avatar subtle breathing
      const breath = Math.sin(elapsed * 2.2) * 0.025;
      avatarMasterGroup.position.y = -0.15 + breath;

      // Frame tilts towards mouse
      frameGroup.rotation.y = mouse.x * 0.35 + Math.sin(elapsed * 0.8) * 0.05;
      frameGroup.rotation.x = -mouse.y * 0.2;

      // Laptop gentle float
      laptopGroup.position.y = -0.65 + Math.sin(elapsed * 1.8 + 1) * 0.02;

      // Slow drift of stardust
      particleField.rotation.y = elapsed * 0.03;

      // Animate butterflies: wing flapping + flight path
      butterfliesData.forEach((bd, idx) => {
        const flap = Math.sin(elapsed * 22 + idx * 3) * 0.75;
        bd.leftWing.rotation.y = flap;
        bd.rightWing.rotation.y = -flap;

        const ang = elapsed * bd.speed * 0.5 + bd.phase;
        bd.group.position.x = Math.cos(ang) * bd.radius;
        bd.group.position.z = Math.sin(ang) * bd.radius * 0.7;
        bd.group.position.y = bd.yOffset + Math.sin(elapsed * 2 + idx) * 0.3;
        bd.group.rotation.y = -ang + Math.PI / 2;
      });

      // Orbiting tech badges
      badgeMeshes.forEach((bm) => {
        const curAngle = bm.baseAngle + elapsed * 0.4;
        bm.group.position.x = Math.cos(curAngle) * bm.rad;
        bm.group.position.z = Math.sin(curAngle) * (bm.rad * 0.6) + 0.3;
        bm.group.position.y = bm.y + Math.sin(elapsed * 2 + bm.baseAngle) * 0.08;
        bm.group.quaternion.copy(camera.quaternion);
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
    <div className="relative w-full h-[620px] lg:h-[720px] overflow-hidden select-none">
      {/* 3D WebGL Canvas Mount */}
      <div
        ref={mountRef}
        onClick={() => {
          soundAmbiance.playMagicSparkle();
          if (onInteract) onInteract();
        }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="Interactive 3D Dark Studio - Move mouse to tilt camera"
      />

      {/* Dark Luxury 3D Controls Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#151522]/90 backdrop-blur-md border border-[#9B72F2]/30 shadow-lg text-xs font-medium text-[#F5F3FA] transition-all hover:border-[#9B72F2]/60">
        <span className="flex items-center gap-2 text-[#C5A7FF]">
          <span className="w-2 h-2 rounded-full bg-[#9B72F2] inline-block shadow-[0_0_8px_#9B72F2]" />
          <span>Interactive 3D Stage</span>
        </span>
        <span className="text-[#3A3554]">|</span>
        <button
          onClick={() => {
            soundAmbiance.playMagicSparkle();
            setIsInteracting(true);
            setTimeout(() => setIsInteracting(false), 800);
          }}
          className="px-2.5 py-1 rounded-full bg-[#9B72F2]/20 hover:bg-[#9B72F2]/35 text-[#C5A7FF] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span>⚡ Pulse Energy</span>
        </button>
        <span className="text-[#3A3554] hidden sm:inline">|</span>
        <span className="text-[#A6A1B5] hidden sm:inline">Move cursor to steer camera</span>
      </div>
    </div>
  );
};
