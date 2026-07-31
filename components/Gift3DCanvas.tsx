"use client";

import { useEffect, useRef, useState } from "react";
import { Gift, Sparkles, RefreshCw } from "lucide-react";
import * as THREE from "three";

const SURPRISES = [
  { id: "heart", title: "Coração Radiante 💖", subtitle: "Amor e carinho em cada detalhe" },
  { id: "diamond", title: "Diamante Imperial 💎", subtitle: "Uma joia brilhante e inesquecível" },
  { id: "teddy", title: "Ursinho Fofo 🧸", subtitle: "Um abraço quentinho de presente" },
  { id: "rose", title: "Rosa Encantada 🌹", subtitle: "Elegância e afeição marcantes" },
  { id: "crown", title: "Coroa Real 👑", subtitle: "Feito para alguém muito especial" },
  { id: "cake", title: "Bolo de Festa 🎂", subtitle: "Para celebrar momentos mágicos" },
];

export default function Gift3DCanvas() {
  const containerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [surpriseIndex, setSurpriseIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 1.4, 8.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Illumination
    scene.add(new THREE.HemisphereLight(0xfff8f4, 0x5b1935, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 4.2);
    key.position.set(4, 7, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);

    const rim = new THREE.PointLight(0xff4f91, 18, 9);
    rim.position.set(-3, 1.5, 2.5);
    scene.add(rim);

    const innerGlow = new THREE.PointLight(0xffc66d, 0, 8);
    innerGlow.position.set(0, 1.2, 0);
    scene.add(innerGlow);

    const stage = new THREE.Group();
    stage.rotation.set(0.12, -0.36, 0);
    scene.add(stage);

    // Box Materials
    const velvet = new THREE.MeshPhysicalMaterial({ color: 0xb71350, roughness: 0.28, metalness: 0.08, clearcoat: 0.72, clearcoatRoughness: 0.24 });
    const roseGold = new THREE.MeshPhysicalMaterial({ color: 0xf5b88f, roughness: 0.18, metalness: 0.82, clearcoat: 1 });
    const darkVelvet = new THREE.MeshStandardMaterial({ color: 0x531027, roughness: 0.55 });

    // Gift Box Structure
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.75, 2.05, 2.75), velvet);
    body.position.y = -0.2;
    body.castShadow = true;
    body.receiveShadow = true;
    stage.add(body);

    const inner = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 2.35), darkVelvet);
    inner.position.y = 0.86;
    stage.add(inner);

    const ribbonV = new THREE.Mesh(new THREE.BoxGeometry(0.38, 2.09, 2.79), roseGold);
    ribbonV.position.y = -0.2;
    ribbonV.castShadow = true;
    stage.add(ribbonV);

    const ribbonH = new THREE.Mesh(new THREE.BoxGeometry(2.79, 2.09, 0.38), roseGold);
    ribbonH.position.y = -0.2;
    stage.add(ribbonH);

    // Lid & Bow
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.86, -1.28);
    stage.add(lidPivot);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.4, 3.02), velvet);
    lid.position.set(0, 0.2, 1.28);
    lid.castShadow = true;
    lidPivot.add(lid);

    const lidRibbonA = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.43, 3.06), roseGold);
    lidRibbonA.position.set(0, 0.21, 1.28);
    lidPivot.add(lidRibbonA);

    const lidRibbonB = new THREE.Mesh(new THREE.BoxGeometry(3.06, 0.43, 0.4), roseGold);
    lidRibbonB.position.set(0, 0.21, 1.28);
    lidPivot.add(lidRibbonB);

    const bow = new THREE.Group();
    bow.position.set(0, 0.62, 1.28);
    lidPivot.add(bow);

    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 16), roseGold);
    knot.scale.set(1.15, 0.8, 1);
    bow.add(knot);

    [-1, 1].forEach((side) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.115, 16, 40, Math.PI * 1.7), roseGold);
      loop.position.set(side * 0.39, 0.1, 0);
      loop.rotation.set(Math.PI / 2, side * 0.42, side * 0.14);
      loop.scale.x = 1.18;
      bow.add(loop);
    });

    const floor = new THREE.Mesh(new THREE.CircleGeometry(3.15, 64), new THREE.MeshStandardMaterial({ color: 0x8a264d, transparent: true, opacity: 0.14, roughness: 1 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.32;
    floor.receiveShadow = true;
    scene.add(floor);

    // --- PROCEDURAL 3D SURPRISES ---
    const surpriseGroup = new THREE.Group();
    stage.add(surpriseGroup);

    // 1. Heart
    const heartGroup = new THREE.Group();
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0.25, 0.25);
    heartShape.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0);
    heartShape.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
    heartShape.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95);
    heartShape.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35);
    heartShape.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0);
    heartShape.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);
    const heartExtrude = new THREE.ExtrudeGeometry(heartShape, { depth: 0.24, bevelEnabled: true, bevelSegments: 4, steps: 2, bevelSize: 0.08, bevelThickness: 0.08 });
    heartExtrude.center();
    const heartMesh = new THREE.Mesh(heartExtrude, new THREE.MeshPhysicalMaterial({ color: 0xff2b6d, emissive: 0xaa0038, emissiveIntensity: 0.6, roughness: 0.15, metalness: 0.1, clearcoat: 1 }));
    heartMesh.rotation.x = Math.PI;
    heartMesh.scale.set(1.25, 1.25, 1.25);
    heartGroup.add(heartMesh);

    // 2. Diamond
    const diamondGroup = new THREE.Group();
    const diamondGeo = new THREE.OctahedronGeometry(0.55, 0);
    diamondGeo.scale(1, 1.3, 1);
    const diamondMesh = new THREE.Mesh(diamondGeo, new THREE.MeshPhysicalMaterial({ color: 0xd4f1f9, emissive: 0x00bcd4, emissiveIntensity: 0.45, roughness: 0.05, metalness: 0.25, clearcoat: 1, transmission: 0.4, transparent: true, opacity: 0.92 }));
    diamondGroup.add(diamondMesh);
    const diamondCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    diamondGroup.add(diamondCore);

    // 3. Teddy Bear
    const teddyGroup = new THREE.Group();
    const bearMat = new THREE.MeshStandardMaterial({ color: 0xc48044, roughness: 0.75 });
    const innerEarMat = new THREE.MeshStandardMaterial({ color: 0xfce4ec, roughness: 0.6 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x221105, roughness: 0.4 });
    const snoutMat = new THREE.MeshStandardMaterial({ color: 0xffecb3, roughness: 0.6 });

    const bearBody = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), bearMat);
    bearBody.position.y = -0.32;
    bearBody.scale.set(1, 1.1, 0.9);
    teddyGroup.add(bearBody);

    const bearHead = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), bearMat);
    bearHead.position.y = 0.22;
    teddyGroup.add(bearHead);

    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), bearMat);
      ear.position.set(side * 0.28, 0.48, 0);
      teddyGroup.add(ear);
      const innerEar = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), innerEarMat);
      innerEar.position.set(side * 0.28, 0.48, 0.05);
      teddyGroup.add(innerEar);

      const arm = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), bearMat);
      arm.position.set(side * 0.38, -0.22, 0.1);
      arm.scale.set(0.9, 1.4, 0.9);
      arm.rotation.z = side * -0.3;
      teddyGroup.add(arm);
    });

    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), snoutMat);
    snout.position.set(0, 0.18, 0.28);
    snout.scale.set(1.2, 0.9, 0.9);
    teddyGroup.add(snout);

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), darkMat);
    nose.position.set(0, 0.22, 0.38);
    teddyGroup.add(nose);

    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), darkMat);
      eye.position.set(side * 0.12, 0.28, 0.31);
      teddyGroup.add(eye);
    });

    // 4. Rose
    const roseGroup = new THREE.Group();
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.5 });
    const petalMat = new THREE.MeshPhysicalMaterial({ color: 0xff3366, emissive: 0x990022, emissiveIntensity: 0.4, roughness: 0.25, metalness: 0.3, clearcoat: 0.8 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 12), stemMat);
    stem.position.y = -0.3;
    roseGroup.add(stem);

    [-1, 1].forEach((side) => {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 10), stemMat);
      leaf.position.set(side * 0.12, -0.2, 0);
      leaf.rotation.z = side * -0.9;
      leaf.scale.set(1, 1, 0.2);
      roseGroup.add(leaf);
    });

    for (let i = 0; i < 7; i++) {
      const petal = new THREE.Mesh(new THREE.SphereGeometry(0.2 - i * 0.015, 12, 12), petalMat);
      petal.position.y = 0.2 + i * 0.02;
      petal.rotation.y = i * 0.8;
      petal.scale.set(1 + (i % 2) * 0.2, 1.2, 0.7);
      roseGroup.add(petal);
    }

    // 5. Crown
    const crownGroup = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.9, roughness: 0.2 });
    const gemMat = new THREE.MeshPhysicalMaterial({ color: 0xe91e63, emissive: 0xff1744, emissiveIntensity: 0.8 });
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.44, 0.25, 24, 1, true), goldMat);
    ring.position.y = -0.1;
    crownGroup.add(ring);

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const radius = 0.46;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 12), goldMat);
      spike.position.set(Math.cos(angle) * radius, 0.18, Math.sin(angle) * radius);
      crownGroup.add(spike);

      const gem = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), gemMat);
      gem.position.set(Math.cos(angle) * radius, 0.38, Math.sin(angle) * radius);
      crownGroup.add(gem);
    }

    // 6. Cake
    const cakeGroup = new THREE.Group();
    const cakeMat = new THREE.MeshStandardMaterial({ color: 0xffc0cb, roughness: 0.4 });
    const frostingMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const candleMat = new THREE.MeshStandardMaterial({ color: 0x4fc3f7, roughness: 0.3 });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xff9800 });

    const cake1 = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.3, 24), cakeMat);
    cake1.position.y = -0.2;
    cakeGroup.add(cake1);
    const frost1 = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.06, 24), frostingMat);
    frost1.position.y = -0.05;
    cakeGroup.add(frost1);

    const cake2 = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 24), cakeMat);
    cake2.position.y = 0.1;
    cakeGroup.add(cake2);
    const frost2 = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.05, 24), frostingMat);
    frost2.position.y = 0.23;
    cakeGroup.add(frost2);

    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 12), candleMat);
    candle.position.y = 0.36;
    cakeGroup.add(candle);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 12), flameMat);
    flame.position.y = 0.52;
    cakeGroup.add(flame);

    const surpriseMeshes = [heartGroup, diamondGroup, teddyGroup, roseGroup, crownGroup, cakeGroup];
    surpriseMeshes.forEach((mesh) => {
      mesh.visible = false;
      surpriseGroup.add(mesh);
    });

    // Sparkles Particles
    const sparkleMaterials = [
      new THREE.MeshStandardMaterial({ color: 0xffd59c, emissive: 0xff9a4a, emissiveIntensity: 1.5, metalness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffd4e3, emissiveIntensity: 1.2 }),
      new THREE.MeshStandardMaterial({ color: 0xff4f91, emissive: 0xff276f, emissiveIntensity: 1.4 }),
    ];
    const sparkles: Array<{ mesh: THREE.Mesh; angle: number; radius: number; speed: number; offset: number }> = [];
    for (let i = 0; i < 28; i++) {
      const geometry = i % 3 === 0 ? new THREE.OctahedronGeometry(0.09) : new THREE.SphereGeometry(0.055, 10, 10);
      const mesh = new THREE.Mesh(geometry, sparkleMaterials[i % sparkleMaterials.length]);
      mesh.visible = false;
      scene.add(mesh);
      sparkles.push({ mesh, angle: i * 2.399, radius: 0.3 + (i % 7) * 0.18, speed: 0.65 + (i % 5) * 0.11, offset: (i % 6) * 0.38 });
    }

    let openTarget = 0;
    let openAmount = 0;
    let pointerX = 0;
    let pointerY = 0;
    let activeSurpriseIndex = 0;

    const handlePointer = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.7;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };
    const handleLeave = () => { pointerX = 0; pointerY = 0; };

    const handleClick = () => {
      if (openTarget <= 0.5) {
        openTarget = 1;
        setIsOpen(true);
        // Cycle surprise on each open
        activeSurpriseIndex = (activeSurpriseIndex + 1) % surpriseMeshes.length;
        setSurpriseIndex(activeSurpriseIndex);

        surpriseMeshes.forEach((mesh, index) => {
          mesh.visible = index === activeSurpriseIndex;
        });
      } else {
        openTarget = 0;
        setIsOpen(false);
      }
    };

    // Show initial surprise mesh when loaded
    surpriseMeshes[0].visible = true;

    container.addEventListener("pointermove", handlePointer);
    container.addEventListener("pointerleave", handleLeave);
    container.addEventListener("click", handleClick);

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      const isCompact = width < 520;
      camera.position.z = isCompact ? 10.6 : 8.2;
      camera.position.y = isCompact ? 1.15 : 1.4;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    const clock = new THREE.Clock();
    let frame = 0;

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      openAmount += (openTarget - openAmount) * (reducedMotion ? 0.3 : 0.075);

      stage.rotation.y += (-0.36 + pointerX - stage.rotation.y) * 0.045;
      stage.rotation.x += (0.12 + pointerY - stage.rotation.x) * 0.045;
      stage.position.y = reducedMotion ? 0 : Math.sin(time * 0.8) * 0.09;

      lidPivot.rotation.x = -openAmount * 1.62;
      lidPivot.position.y = 0.86 + openAmount * 0.28;
      innerGlow.intensity = openAmount * 28;

      // Animate active surprise elevation & spin
      const rise = Math.sin(Math.min(openAmount, 1) * Math.PI * 0.5) * 1.45;
      surpriseGroup.position.y = 0.2 + rise;

      const scale = Math.sin(Math.min(openAmount, 1) * Math.PI * 0.5);
      surpriseGroup.scale.setScalar(Math.max(0.001, scale));

      const activeMesh = surpriseMeshes[activeSurpriseIndex];
      if (activeMesh) {
        activeMesh.rotation.y = time * 0.85;
        activeMesh.position.y = Math.sin(time * 2.2) * 0.06;
      }

      sparkles.forEach((particle, index) => {
        particle.mesh.visible = openAmount > 0.04;
        const particleRise = openAmount * (0.7 + particle.offset + (index % 4) * 0.36);
        particle.mesh.position.set(
          Math.cos(particle.angle + time * 0.22) * particle.radius * openAmount,
          0.9 + particleRise + Math.sin(time * particle.speed + index) * 0.1,
          Math.sin(particle.angle + time * 0.22) * particle.radius * openAmount
        );
        const particleScale = Math.sin(openAmount * Math.PI * 0.82) * (0.65 + (index % 3) * 0.18);
        particle.mesh.scale.setScalar(Math.max(0.01, particleScale));
        particle.mesh.rotation.y = time + index;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointermove", handlePointer);
      container.removeEventListener("pointerleave", handleLeave);
      container.removeEventListener("click", handleClick);
      renderer.dispose();
      renderer.domElement.remove();
      scene.traverse((object) => { if (object instanceof THREE.Mesh) object.geometry.dispose(); });
      [...sparkleMaterials, velvet, roseGold, darkVelvet, bearMat, innerEarMat, darkMat, snoutMat, stemMat, petalMat, goldMat, gemMat, cakeMat, frostingMat, candleMat, flameMat].forEach((material) => material.dispose());
    };
  }, []);

  const currentSurprise = SURPRISES[surpriseIndex];

  return (
    <div className={`gift-3d-wrapper${isOpen ? " is-open" : ""}`}>
      <div className="gift-orbit orbit-one" aria-hidden="true" />
      <div className="gift-orbit orbit-two" aria-hidden="true" />
      <button ref={containerRef} type="button" className="gift-3d-container" aria-label={isOpen ? "Fechar presente virtual" : "Abrir presente virtual"} />
      
      {isOpen ? (
        <div className="gift-surprise-badge animate-fade-in" aria-live="polite">
          <div className="surprise-header">
            <Sparkles className="icon-glow" size={16} />
            <span>Surpresa Revelada!</span>
          </div>
          <strong>{currentSurprise.title}</strong>
          <p>{currentSurprise.subtitle}</p>
          <div className="surprise-hint">
            <RefreshCw size={12} /> Clique novamente para fechar/trocar
          </div>
        </div>
      ) : (
        <div className="gift-premium-label" aria-hidden="true">
          <span>Experiência exclusiva</span>
          <strong>Toque para revelar a surpresa</strong>
        </div>
      )}

      <div className="scroll-3d-indicator" aria-hidden="true">
        {isOpen ? <Sparkles size={15} /> : <Gift size={15} />}
        <span>{isOpen ? currentSurprise.title : "Toque na caixa para abrir"}</span>
      </div>
    </div>
  );
}

