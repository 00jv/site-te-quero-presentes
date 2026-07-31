"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Moon, Sun, RotateCw } from "lucide-react";
import * as THREE from "three";

export default function Store3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lightingRef = useRef<{
    renderer: THREE.WebGLRenderer;
    ambient: THREE.HemisphereLight;
    sun: THREE.DirectionalLight;
    interior: THREE.PointLight;
    sign: THREE.PointLight;
  } | null>(null);
  const [isNightMode, setIsNightMode] = useState(false);
  const [activeView, setActiveView] = useState<"3d" | "map">("3d");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.65, 8.2);
    camera.lookAt(0, 0.35, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // --- LIGHTING SETUP ---
    const ambientLight = new THREE.HemisphereLight(0xffffff, 0x443322, 2.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 4.2);
    sunLight.position.set(5, 8, 6);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    scene.add(sunLight);

    // Interior Warm Spotlight (Highlights shelves)
    const interiorLight = new THREE.PointLight(0xffd59c, 24, 8);
    interiorLight.position.set(0, 0.9, 0.2);
    scene.add(interiorLight);

    // Banner Spotlight
    const bannerSpotlight = new THREE.PointLight(0xffffff, 12, 6);
    bannerSpotlight.position.set(0, 2.4, 2.0);
    scene.add(bannerSpotlight);

    lightingRef.current = {
      renderer,
      ambient: ambientLight,
      sun: sunLight,
      interior: interiorLight,
      sign: bannerSpotlight,
    };

    // Main Store Group
    const storeGroup = new THREE.Group();
    storeGroup.rotation.y = -0.08;
    scene.add(storeGroup);

    // --- MATERIALS ---
    const wallGreyMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.6 });
    const wallGreenMat = new THREE.MeshStandardMaterial({ color: 0x1b7e36, roughness: 0.35 });
    const wallDarkMat = new THREE.MeshStandardMaterial({ color: 0x1a2e1e, roughness: 0.4 });
    const signTopMat = new THREE.MeshStandardMaterial({ color: 0xefefef, roughness: 0.25 });
    const greenBannerMat = new THREE.MeshStandardMaterial({ color: 0x248a3d, roughness: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.92, opacity: 0.3, transparent: true, roughness: 0.05, clearcoat: 1 });
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xa0a0a0, roughness: 0.8 });
    const shelfWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const pinkBowMat = new THREE.MeshPhysicalMaterial({ color: 0xe82f73, emissive: 0x900030, emissiveIntensity: 0.4, metalness: 0.2, roughness: 0.15, clearcoat: 1 });
    const yellowStandMat = new THREE.MeshStandardMaterial({ color: 0xffd54f, roughness: 0.4 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.7 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xf7f3ef, roughness: 0.32 });
    const handleMat = new THREE.MeshStandardMaterial({ color: 0xc8a96a, metalness: 0.75, roughness: 0.22 });

    // --- 1. SIDEWALK & ROAD ---
    const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.2, 4.2), sidewalkMat);
    sidewalk.position.set(0, -1.2, 0.8);
    sidewalk.receiveShadow = true;
    storeGroup.add(sidewalk);

    // --- 2. MAIN BUILDING STRUCTURE ---
    const buildingBody = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.2, 3.2), wallGreyMat);
    buildingBody.position.set(0, 0.4, -0.8);
    buildingBody.castShadow = true;
    buildingBody.receiveShadow = true;
    storeGroup.add(buildingBody);

    // Left Front Green Wall (Vibrant Storefront Green #1b7e36)
    const greenWall = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 0.15), wallGreenMat);
    greenWall.position.set(-1.45, 0.05, 0.85);
    greenWall.castShadow = true;
    storeGroup.add(greenWall);

    // Number 557 High-Res Plate
    const numCanvas = document.createElement("canvas");
    numCanvas.width = 256;
    numCanvas.height = 128;
    const numCtx = numCanvas.getContext("2d");
    if (numCtx) {
      numCtx.fillStyle = "#1b7e36";
      numCtx.fillRect(0, 0, 256, 128);
      numCtx.strokeStyle = "#ffffff";
      numCtx.lineWidth = 6;
      numCtx.strokeRect(8, 8, 240, 112);
      numCtx.fillStyle = "#ffffff";
      numCtx.font = "bold 72px sans-serif";
      numCtx.textAlign = "center";
      numCtx.textBaseline = "middle";
      numCtx.fillText("557", 128, 64);
    }
    const numTexture = new THREE.CanvasTexture(numCanvas);
    const numPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.28), new THREE.MeshBasicMaterial({ map: numTexture }));
    numPlate.position.set(-1.45, 0.88, 0.94);
    storeGroup.add(numPlate);

    // Glass Door Entrance (Center)
    const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.1, 0.08), glassMat);
    glassDoor.position.set(-0.05, 0.0, 0.85);
    storeGroup.add(glassDoor);

    // Right Display Wall Surround (Dark Green Accent)
    const rightWallFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.2, 0.12), wallDarkMat);
    rightWallFrame.position.set(1.45, 0.05, 0.82);
    storeGroup.add(rightWallFrame);

    // Right Display Glass Window
    const glassWindow = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.08), glassMat);
    glassWindow.position.set(1.45, 0.0, 0.88);
    storeGroup.add(glassWindow);

    // Molduras, puxador e rodapé deixam a fachada legível mesmo em telas pequenas.
    const addFacadeBar = (width: number, height: number, x: number, y: number) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.08), frameMat);
      bar.position.set(x, y, 0.94);
      bar.castShadow = true;
      storeGroup.add(bar);
    };

    addFacadeBar(1.32, 0.07, -0.05, 1.06);
    addFacadeBar(1.32, 0.07, -0.05, -1.08);
    addFacadeBar(0.07, 2.21, -0.68, -0.01);
    addFacadeBar(0.07, 2.21, 0.58, -0.01);

    const doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.48, 0.045), handleMat);
    doorHandle.position.set(0.34, -0.03, 1.01);
    storeGroup.add(doorHandle);

    const facadeBase = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.18, 0.28), wallDarkMat);
    facadeBase.position.set(0, -1.11, 0.89);
    facadeBase.castShadow = true;
    storeGroup.add(facadeBase);

    // --- 3. DETAILED WHITE SHELF UNIT IN STORE INTERIOR ---
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(-0.05, -0.1, 0.3);
    storeGroup.add(shelfGroup);

    // Main Shelf Frame (White Multi-Compartment Cabinet)
    const mainShelfBack = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 0.05), shelfWhiteMat);
    shelfGroup.add(mainShelfBack);

    // Horizontal Shelves
    for (let s = 0; s < 4; s++) {
      const shelfLevel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.4), shelfWhiteMat);
      shelfLevel.position.set(0, -0.85 + s * 0.55, 0.18);
      shelfGroup.add(shelfLevel);
    }

    // Vertical Divider
    const shelfDivider = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.8, 0.4), shelfWhiteMat);
    shelfDivider.position.set(0, 0, 0.18);
    shelfGroup.add(shelfDivider);

    // 3D Teddy Bears & Gift Items on Shelves
    const bearMat = new THREE.MeshStandardMaterial({ color: 0xc48044, roughness: 0.7 });
    const bearSnoutMat = new THREE.MeshStandardMaterial({ color: 0xffecb3 });
    const boxColors = [0xff2a70, 0xffd54f, 0x4fc3f7, 0xab47bc, 0x2e7d32];

    for (let r = 0; r < 3; r++) {
      for (const [sideIndex, side] of [-0.28, 0.28].entries()) {
        if ((r + sideIndex) % 3 !== 1) {
          // Teddy Bear
          const bear = new THREE.Group();
          bear.position.set(side, -0.55 + r * 0.55, 0.22);
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), bearMat);
          bear.add(head);
          const snout = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), bearSnoutMat);
          snout.position.set(0, -0.02, 0.08);
          bear.add(snout);
          [-1, 1].forEach((eSide) => {
            const ear = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), bearMat);
            ear.position.set(eSide * 0.08, 0.08, 0);
            bear.add(ear);
          });
          bear.scale.setScalar(1.2);
          shelfGroup.add(bear);
        } else {
          // Gift Box
          const gift = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 0.18, 0.18),
            new THREE.MeshStandardMaterial({ color: boxColors[(r * 2 + sideIndex) % boxColors.length], roughness: 0.3 })
          );
          gift.position.set(side, -0.55 + r * 0.55, 0.22);
          shelfGroup.add(gift);
        }
      }
    }

    // --- 4. HIGH-RESOLUTION STORE BANNER & LOGO ---
    const topSign = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.95, 0.25), signTopMat);
    topSign.position.set(0, 1.58, 0.92);
    topSign.castShadow = true;
    storeGroup.add(topSign);

    // Canvas Texture 1024x256 for Main Top Signboard (Exact Photo Replica)
    const signCanvas = document.createElement("canvas");
    signCanvas.width = 1024;
    signCanvas.height = 256;
    const signCtx = signCanvas.getContext("2d");

    const drawCustomRoundRect = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number,
      fillColor: string,
      strokeColor?: string,
      strokeWidth?: number
    ) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fillStyle = fillColor;
      ctx.fill();
      if (strokeColor && strokeWidth) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth;
        ctx.stroke();
      }
    };

    if (signCtx) {
      // Light Grey Marquee Background (#ececec)
      signCtx.fillStyle = "#ececec";
      signCtx.fillRect(0, 0, 1024, 256);

      // Bullet Lists Left (Exact Photo Text)
      signCtx.fillStyle = "#334433";
      signCtx.font = "bold 19px sans-serif";
      signCtx.textAlign = "left";
      signCtx.fillText("• Perfumaria", 35, 45);
      signCtx.fillText("• Brinquedos", 35, 80);
      signCtx.fillText("• Cestas em Geral", 35, 115);
      signCtx.fillText("• Piercing", 35, 150);
      signCtx.fillText("• Folheados", 35, 185);
      signCtx.fillText("• Bijouterias", 35, 220);

      // Bullet Lists Right (Exact Photo Text)
      signCtx.textAlign = "right";
      signCtx.fillText("• Papelaria", 989, 45);
      signCtx.fillText("• Decorações", 989, 80);
      signCtx.fillText("• Pelúcias", 989, 115);
      signCtx.fillText("• Xerox", 989, 150);
      signCtx.fillText("• Recargas em Geral", 989, 185);
      signCtx.fillText("• CajuCap", 989, 220);

      // Outer Pink/Lilac Bow Frame (#e880a6)
      drawCustomRoundRect(signCtx, 250, 12, 524, 232, 45, "#e880a6");

      // SOLID DEEP GREEN BACKGROUND (#165b1f) DIRECTLY BEHIND "TE QUERO" TEXT
      drawCustomRoundRect(signCtx, 270, 28, 484, 200, 35, "#165b1f");

      // Main Title Text "Te Quero" in BOLD WHITE (#ffffff)
      signCtx.fillStyle = "#ffffff";
      signCtx.font = "900 82px serif";
      signCtx.textAlign = "center";
      signCtx.fillText("Te Quero", 512, 128);

      // Subtitle "A sua loja de Presentes" in WHITE (#ffffff)
      signCtx.fillStyle = "#ffffff";
      signCtx.font = "bold 24px sans-serif";
      signCtx.fillText("A sua loja de Presentes", 512, 184);
    }
    const signTexture = new THREE.CanvasTexture(signCanvas);
    signTexture.colorSpace = THREE.SRGBColorSpace;
    signTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const signFace = new THREE.Mesh(new THREE.PlaneGeometry(4.75, 0.88), new THREE.MeshBasicMaterial({ map: signTexture, toneMapped: false }));
    signFace.position.set(0, 1.58, 1.06);
    storeGroup.add(signFace);

    // 3D Pink Bow Emblem on Top Signboard
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), pinkBowMat);
    bowKnot.position.set(0, 2.12, 1.08);
    bowKnot.scale.set(1.2, 0.8, 1);
    storeGroup.add(bowKnot);

    [-1, 1].forEach((side) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.09, 16, 32, Math.PI * 1.7), pinkBowMat);
      loop.position.set(side * 0.34, 2.16, 1.08);
      loop.rotation.set(Math.PI / 2, side * 0.4, 0);
      storeGroup.add(loop);
    });

    // Vibrant Green Sub-banner "@tequeropresentes_ Te Quero Presentes"
    const greenBanner = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.32, 0.26), greenBannerMat);
    greenBanner.position.set(0, 1.02, 0.92);
    storeGroup.add(greenBanner);

    const greenBannerCanvas = document.createElement("canvas");
    greenBannerCanvas.width = 1024;
    greenBannerCanvas.height = 128;
    const gbCtx = greenBannerCanvas.getContext("2d");
    if (gbCtx) {
      gbCtx.fillStyle = "#1b7e36";
      gbCtx.fillRect(0, 0, 1024, 128);
      gbCtx.fillStyle = "#ffffff";
      gbCtx.font = "bold 44px sans-serif";
      gbCtx.textAlign = "center";
      gbCtx.fillText("@tequeropresentes_  •  Te Quero Presentes", 512, 78);
    }
    const gbTexture = new THREE.CanvasTexture(greenBannerCanvas);
    gbTexture.colorSpace = THREE.SRGBColorSpace;
    gbTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const gbFace = new THREE.Mesh(new THREE.PlaneGeometry(4.75, 0.28), new THREE.MeshBasicMaterial({ map: gbTexture, toneMapped: false }));
    gbFace.position.set(0, 1.02, 1.06);
    storeGroup.add(gbFace);

    // --- 5. SIDE SIGNBOARD (Matching Photo 2) ---
    const sideSignCanvas = document.createElement("canvas");
    sideSignCanvas.width = 512;
    sideSignCanvas.height = 336;
    const ssCtx = sideSignCanvas.getContext("2d");
    if (ssCtx) {
      ssCtx.fillStyle = "#dcefdc";
      ssCtx.fillRect(0, 0, 512, 336);
      ssCtx.strokeStyle = "#e82f73";
      ssCtx.lineWidth = 10;
      ssCtx.strokeRect(20, 20, 472, 296);
      ssCtx.fillStyle = "#b71350";
      ssCtx.font = "bold 64px serif";
      ssCtx.textAlign = "center";
      ssCtx.fillText("Te Quero", 256, 160);
      ssCtx.fillStyle = "#444444";
      ssCtx.font = "bold 26px sans-serif";
      ssCtx.fillText("A sua loja de Presentes", 256, 230);
    }
    const sideSignTexture = new THREE.CanvasTexture(sideSignCanvas);
    const sideSignPlate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.98, 1.45), new THREE.MeshStandardMaterial({ map: sideSignTexture, roughness: 0.3 }));
    sideSignPlate.position.set(-2.5, 1.4, -0.2);
    storeGroup.add(sideSignPlate);

    // --- 6. SIDEWALK STAND SIGN (Caju Cap Yellow Board) ---
    const standSign = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.75, 0.05), yellowStandMat);
    standSign.position.set(0.4, -0.7, 1.8);
    standSign.rotation.y = 0.25;
    storeGroup.add(standSign);

    // --- 7. UTILITY POLE (Left Side) ---
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.4, 16), poleMat);
    pole.position.set(-2.8, 0.8, 1.8);
    storeGroup.add(pole);

    const poleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.7, 16), wallGreyMat);
    poleBase.position.set(-2.8, -0.85, 1.8);
    storeGroup.add(poleBase);

    // --- INTERACTION & ANIMATION LOOP ---
    let pointerX = 0;
    let pointerIsDown = false;
    let targetRotation = -0.08;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && !pointerIsDown) return;
      const rect = container.getBoundingClientRect();
      pointerX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width - 0.5) * 0.62, -0.31, 0.31);
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerIsDown = true;
      container.setPointerCapture(e.pointerId);
      container.classList.add("is-dragging");
      handlePointerMove(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      pointerIsDown = false;
      if (container.hasPointerCapture(e.pointerId)) container.releasePointerCapture(e.pointerId);
      container.classList.remove("is-dragging");
    };

    const handlePointerLeave = () => {
      if (pointerIsDown) return;
      pointerX = 0;
    };

    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerup", handlePointerUp);
    container.addEventListener("pointercancel", handlePointerUp);
    container.addEventListener("pointerleave", handlePointerLeave);

    const resize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      const verticalFov = THREE.MathUtils.degToRad(camera.fov);
      const horizontalFit = 7.4 / (2 * Math.tan(verticalFov / 2) * camera.aspect);
      camera.position.z = Math.max(8.2, horizontalFit);
      camera.lookAt(0, 0.35, 0);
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

      // Smooth rotation towards pointer or gentle bobbing
      targetRotation = -0.08 + pointerX;
      storeGroup.rotation.y += (targetRotation - storeGroup.rotation.y) * 0.05;
      storeGroup.position.y = Math.sin(time * 0.9) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerup", handlePointerUp);
      container.removeEventListener("pointercancel", handlePointerUp);
      container.removeEventListener("pointerleave", handlePointerLeave);
      lightingRef.current = null;
      renderer.dispose();
      renderer.domElement.remove();
      scene.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        obj.geometry.dispose();
        const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
        materials.forEach((material) => {
          if ("map" in material && material.map instanceof THREE.Texture) material.map.dispose();
          material.dispose();
        });
      });
    };
  }, []);

  useEffect(() => {
    const lighting = lightingRef.current;
    if (!lighting) return;

    lighting.renderer.toneMappingExposure = isNightMode ? 0.92 : 1.35;
    lighting.ambient.color.setHex(isNightMode ? 0x7185b5 : 0xffffff);
    lighting.ambient.groundColor.setHex(isNightMode ? 0x10162a : 0x443322);
    lighting.ambient.intensity = isNightMode ? 1.35 : 2.4;
    lighting.sun.color.setHex(isNightMode ? 0x9eb8ff : 0xffffff);
    lighting.sun.intensity = isNightMode ? 1.25 : 4.2;
    lighting.interior.intensity = isNightMode ? 34 : 24;
    lighting.sign.intensity = isNightMode ? 18 : 12;
  }, [isNightMode]);

  const openGoogleMaps = () => {
    window.open("https://www.google.com/maps/place/Te+Quero+Presentes/@-10.9071717,-37.03532,17z/data=!3m1!4b1!4m6!3m5!1s0x71ab499131d5f2b:0x83b8ed747801b6dd!8m2!3d-10.9071717!4d-37.03532!16s%2Fg%2F11w7f8f9y0", "_blank");
  };

  return (
    <div className={`store-3d-wrapper ${isNightMode ? "is-night" : ""}`}>
      <div className="store-3d-header-bar">
        <div className="store-view-tabs" role="tablist" aria-label="Visualização da loja">
          <button
            type="button"
            className={`view-tab-btn ${activeView === "3d" ? "active" : ""}`}
            onClick={() => setActiveView("3d")}
            role="tab"
            aria-selected={activeView === "3d"}
            aria-controls="store-3d-panel"
          >
            🏢 Maquete 3D
          </button>
          <button
            type="button"
            className={`view-tab-btn ${activeView === "map" ? "active" : ""}`}
            onClick={() => setActiveView("map")}
            role="tab"
            aria-selected={activeView === "map"}
            aria-controls="store-map-panel"
          >
            🗺️ Mapa Google
          </button>
        </div>

        <button
          type="button"
          className="store-mode-toggle"
          onClick={() => setIsNightMode(!isNightMode)}
          title={isNightMode ? "Mudar para Modo Dia" : "Mudar para Modo Noite"}
          aria-pressed={isNightMode}
        >
          {isNightMode ? <Sun size={15} /> : <Moon size={15} />}
          <span>{isNightMode ? "Dia" : "Noite"}</span>
        </button>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        id="store-3d-panel"
        className="store-3d-canvas-container"
        title="Passe o mouse para girar a loja em 3D"
        role="tabpanel"
        aria-label="Maquete 3D interativa da fachada da Te Quero Presentes"
        aria-hidden={activeView !== "3d"}
        style={{ display: activeView === "3d" ? "block" : "none" }}
      />

      {/* Official Google Maps Iframe Container */}
      <div
        id="store-map-panel"
        className="google-map-iframe-container animate-fade-in"
        role="tabpanel"
        aria-hidden={activeView !== "map"}
        style={{ display: activeView === "map" ? "block" : "none" }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.7423956115117!2d-37.035320024171845!3d-10.907171721732448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x71ab499131d5f2b%3A0x83b8ed747801b6dd!2sTe%20Quero%20Presentes!5e0!3m2!1spt-BR!2sbr!4v1785513494490!5m2!1spt-BR!2sbr"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Localização Te Quero Presentes no Google Maps"
        />
      </div>

      <div className="store-3d-actions">
        <span className="hint-text">
          <RotateCw size={13} /> {activeView === "3d" ? "Mova o mouse/touch para explorar em 3D" : "Mapa Oficial do Google Maps"}
        </span>
        <button type="button" className="button button-card-primary maps-btn" onClick={openGoogleMaps}>
          <MapPin size={15} /> Abrir no App do Maps
        </button>
      </div>
    </div>
  );
}
