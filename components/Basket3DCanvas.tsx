"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Sparkles, Eye } from "lucide-react";
import * as THREE from "three";
import { BasketOption } from "@/data/basketItems";

interface Basket3DCanvasProps {
  selectedBase: BasketOption | null;
  selectedGourmet: string[];
  selectedDrinks: string[];
  selectedExtras: string[];
  hasCard: boolean;
}

export default function Basket3DCanvas({
  selectedBase,
  selectedGourmet,
  selectedDrinks,
  selectedExtras,
  hasCard,
}: Basket3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetCameraRef = useRef<() => void>(() => {});
  const [totalItemsCount, setTotalItemsCount] = useState(0);

  useEffect(() => {
    setTotalItemsCount(
      selectedGourmet.length +
        selectedDrinks.length +
        selectedExtras.length +
        (hasCard ? 1 : 0)
    );
  }, [selectedGourmet, selectedDrinks, selectedExtras, hasCard]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- THREE.JS SETUP ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 1.7, 5.8);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // --- LIGHTS ---
    scene.add(new THREE.HemisphereLight(0xfff5ea, 0x3d1c28, 2.4));

    const mainLight = new THREE.DirectionalLight(0xffffff, 3.8);
    mainLight.position.set(5, 8, 6);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(1024, 1024);
    mainLight.shadow.bias = -0.0005;
    scene.add(mainLight);

    const fillLight = new THREE.PointLight(0xff7bb0, 12, 10);
    fillLight.position.set(-4, 2.5, 3);
    scene.add(fillLight);

    const warmGlow = new THREE.PointLight(0xffd59e, 10, 8);
    warmGlow.position.set(0, 1.8, -1);
    scene.add(warmGlow);

    // --- ROOT STAGE ---
    const stage = new THREE.Group();
    stage.rotation.y = -0.3;
    stage.rotation.x = 0.15;
    stage.position.set(0, -0.1, 0);
    scene.add(stage);

    // --- BASE CONTAINER & ITEM GROUPS ---
    const baseGroup = new THREE.Group();
    const itemsGroup = new THREE.Group();
    stage.add(baseGroup);
    stage.add(itemsGroup);

    // Floor Shadow Receiver
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.5, 64),
      new THREE.MeshStandardMaterial({
        color: 0x4a1525,
        transparent: true,
        opacity: 0.18,
        roughness: 1,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.1;
    floor.receiveShadow = true;
    scene.add(floor);

    // --- MATERIALS REUSABLE ---
    const wickerMat = new THREE.MeshStandardMaterial({ color: 0xbb8a52, roughness: 0.8 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.65 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.7 });
    const luxuryBoxMat = new THREE.MeshPhysicalMaterial({
      color: 0x9b1b47,
      roughness: 0.3,
      metalness: 0.1,
      clearcoat: 0.6,
    });
    const roseGoldMat = new THREE.MeshStandardMaterial({ color: 0xf5b88f, metalness: 0.8, roughness: 0.2 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.85,
      transparent: true,
      opacity: 0.9,
      roughness: 0.1,
      clearcoat: 1,
    });
    const breadMat = new THREE.MeshStandardMaterial({ color: 0xe3a857, roughness: 0.7 });
    const chocolateMat = new THREE.MeshStandardMaterial({ color: 0x3d2314, roughness: 0.4 });
    const goldFoilMat = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.9, roughness: 0.2 });
    const fruitRedMat = new THREE.MeshPhysicalMaterial({ color: 0xdd1133, roughness: 0.2, clearcoat: 0.8 });
    const fruitGreenMat = new THREE.MeshStandardMaterial({ color: 0x43a047, roughness: 0.4 });
    const cheeseMat = new THREE.MeshStandardMaterial({ color: 0xffca28, roughness: 0.5 });
    const wineGlassMat = new THREE.MeshStandardMaterial({ color: 0x1a3322, roughness: 0.3 });
    const redWaxMat = new THREE.MeshStandardMaterial({ color: 0x990000, roughness: 0.3 });
    const bearMat = new THREE.MeshStandardMaterial({ color: 0xc48044, roughness: 0.8 });
    const rosePetalMat = new THREE.MeshPhysicalMaterial({ color: 0xe91e63, roughness: 0.3, clearcoat: 0.5 });

    // --- FUNCTION TO REBUILD THE BASE 3D MESH ---
    function buildBase(baseId: string | undefined) {
      while (baseGroup.children.length > 0) {
        const child = baseGroup.children[0];
        baseGroup.remove(child);
      }

      if (baseId === "caixa-cartonada") {
        // Luxury Box
        const boxBody = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 2.4), luxuryBoxMat);
        boxBody.position.y = -0.3;
        boxBody.castShadow = true;
        boxBody.receiveShadow = true;
        baseGroup.add(boxBody);

        const innerFill = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.1, 2.1), new THREE.MeshStandardMaterial({ color: 0xffeeea, roughness: 0.9 }));
        innerFill.position.y = 0.36;
        baseGroup.add(innerFill);

        // Satin Ribbon
        const ribH = new THREE.Mesh(new THREE.BoxGeometry(3.24, 1.42, 0.35), roseGoldMat);
        ribH.position.y = -0.3;
        baseGroup.add(ribH);
        const ribV = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.42, 2.44), roseGoldMat);
        ribV.position.y = -0.3;
        baseGroup.add(ribV);

        // Tilted Lid behind
        const lid = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.25, 2.5), luxuryBoxMat);
        lid.position.set(0, 0.4, -1.35);
        lid.rotation.x = -Math.PI / 4;
        lid.castShadow = true;
        baseGroup.add(lid);
      } else if (baseId === "bau-rustico") {
        // Wooden Chest
        const chest = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.3, 2.3), darkWoodMat);
        chest.position.y = -0.35;
        chest.castShadow = true;
        chest.receiveShadow = true;
        baseGroup.add(chest);

        const innerFill = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.1, 2.0), new THREE.MeshStandardMaterial({ color: 0xd2b48c, roughness: 0.9 }));
        innerFill.position.y = 0.26;
        baseGroup.add(innerFill);

        // Metal Trim Corner Brackets & Latch
        [-1.52, 1.52].forEach((x) => {
          const band = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.34, 2.34), brassMat);
          band.position.set(x, -0.35, 0);
          baseGroup.add(band);
        });

        const latch = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 0.1), brassMat);
        latch.position.set(0, -0.2, 1.18);
        baseGroup.add(latch);

        // Open Chest Lid
        const lid = new THREE.Mesh(new THREE.BoxGeometry(3.14, 0.35, 2.34), darkWoodMat);
        lid.position.set(0, 0.45, -1.25);
        lid.rotation.x = -Math.PI / 3;
        lid.castShadow = true;
        baseGroup.add(lid);
      } else if (baseId === "bandeja-cafe") {
        // Wooden Tray
        const trayBottom = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.15, 2.6), woodMat);
        trayBottom.position.y = -0.8;
        trayBottom.castShadow = true;
        trayBottom.receiveShadow = true;
        baseGroup.add(trayBottom);

        // Tray Borders
        const borderF = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.35, 0.12), woodMat);
        borderF.position.set(0, -0.65, 1.3);
        baseGroup.add(borderF);
        const borderB = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.35, 0.12), woodMat);
        borderB.position.set(0, -0.65, -1.3);
        baseGroup.add(borderB);

        [-1.78, 1.78].forEach((x) => {
          const borderSide = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.35, 2.6), woodMat);
          borderSide.position.set(x, -0.65, 0);
          baseGroup.add(borderSide);

          // Handle cutouts
          const handle = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 12, 24, Math.PI), woodMat);
          handle.position.set(x * 1.01, -0.5, 0);
          handle.rotation.y = Math.PI / 2;
          baseGroup.add(handle);
        });
      } else {
        // Default: Wicker Basket (vime-classica)
        const basketBody = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.3, 1.3, 24), wickerMat);
        basketBody.position.y = -0.35;
        basketBody.castShadow = true;
        basketBody.receiveShadow = true;
        baseGroup.add(basketBody);

        const rim = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.08, 16, 32), wickerMat);
        rim.position.y = 0.3;
        rim.rotation.x = Math.PI / 2;
        baseGroup.add(rim);

        const cloth = new THREE.Mesh(
          new THREE.CylinderGeometry(1.55, 1.5, 0.1, 24),
          new THREE.MeshStandardMaterial({ color: 0xfff5ee, roughness: 0.9 })
        );
        cloth.position.y = 0.28;
        baseGroup.add(cloth);

        // Wicker Arch Handle
        const handle = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.07, 16, 40, Math.PI), wickerMat);
        handle.position.set(0, 0.3, 0);
        handle.rotation.z = Math.PI;
        handle.rotation.y = Math.PI / 2;
        handle.scale.set(1, 1.35, 1);
        baseGroup.add(handle);
      }
    }

    // --- PROCEDURAL 3D ITEMS BUILDER ---
    function buildItems() {
      while (itemsGroup.children.length > 0) {
        const child = itemsGroup.children[0];
        itemsGroup.remove(child);
      }

      const activeItems: Array<{ id: string; category: string }> = [];

      selectedGourmet.forEach((id) => activeItems.push({ id, category: "gourmet" }));
      selectedDrinks.forEach((id) => activeItems.push({ id, category: "bebida" }));
      selectedExtras.forEach((id) => activeItems.push({ id, category: "mimo" }));
      if (hasCard) activeItems.push({ id: "cartao-afetivo", category: "mimo" });

      const slots = [
        { x: -0.7, z: -0.4, rotY: 0.2 },
        { x: 0.75, z: -0.4, rotY: -0.25 },
        { x: 0, z: -0.6, rotY: 0 },
        { x: -0.85, z: 0.35, rotY: -0.15 },
        { x: 0.85, z: 0.35, rotY: 0.3 },
        { x: 0, z: 0.45, rotY: 0.1 },
        { x: -0.4, z: 0, rotY: 0.4 },
        { x: 0.4, z: 0, rotY: -0.3 },
      ];

      activeItems.forEach((item, index) => {
        const slot = slots[index % slots.length];
        const itemMeshGroup = new THREE.Group();
        itemMeshGroup.position.set(slot.x, 0.35, slot.z);
        itemMeshGroup.rotation.y = slot.rotY;

        switch (item.id) {
          // --- GOURMET ---
          case "croissant": {
            [-0.2, 0.2].forEach((offset) => {
              const crescent = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.08, 12, 20, Math.PI * 1.3), breadMat);
              crescent.position.set(offset, 0.08, 0);
              crescent.rotation.x = Math.PI / 2;
              crescent.castShadow = true;
              itemMeshGroup.add(crescent);
            });
            break;
          }
          case "geleia": {
            const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.42, 16), glassMat);
            jar.position.y = 0.21;
            jar.castShadow = true;
            itemMeshGroup.add(jar);
            const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.3, 16), fruitRedMat);
            fill.position.y = 0.17;
            itemMeshGroup.add(fill);
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.08, 16), redWaxMat);
            cap.position.y = 0.44;
            itemMeshGroup.add(cap);
            break;
          }
          case "ferrero": {
            const box = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.24, 0.45), goldFoilMat);
            box.position.y = 0.12;
            box.castShadow = true;
            itemMeshGroup.add(box);
            for (let r = -0.18; r <= 0.18; r += 0.36) {
              for (let c = -0.15; c <= 0.15; c += 0.3) {
                const choc = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), chocolateMat);
                choc.position.set(r, 0.26, c);
                itemMeshGroup.add(choc);
              }
            }
            break;
          }
          case "frutas": {
            const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.2, 0.16, 16), glassMat);
            bowl.position.y = 0.08;
            bowl.castShadow = true;
            itemMeshGroup.add(bowl);
            for (let i = 0; i < 6; i++) {
              const berry = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 10), fruitRedMat);
              berry.position.set(Math.cos(i) * 0.16, 0.18, Math.sin(i) * 0.16);
              berry.rotation.x = Math.PI;
              itemMeshGroup.add(berry);
            }
            break;
          }
          case "queijo-salame": {
            const board = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.06, 20), woodMat);
            board.position.y = 0.03;
            board.castShadow = true;
            itemMeshGroup.add(board);
            const cheese = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.14, 3), cheeseMat);
            cheese.position.set(-0.1, 0.12, 0);
            itemMeshGroup.add(cheese);
            break;
          }
          case "torradas": {
            for (let t = 0; t < 3; t++) {
              const toast = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.24), breadMat);
              toast.position.set(0, 0.03 + t * 0.06, 0);
              toast.rotation.y = t * 0.2;
              toast.castShadow = true;
              itemMeshGroup.add(toast);
            }
            break;
          }

          // --- BEBIDAS ---
          case "suco-natural": {
            const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.65, 16), glassMat);
            bottle.position.y = 0.32;
            bottle.castShadow = true;
            itemMeshGroup.add(bottle);
            const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 16), new THREE.MeshStandardMaterial({ color: 0xff9800, roughness: 0.3 }));
            liquid.position.y = 0.27;
            itemMeshGroup.add(liquid);
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 12), fruitGreenMat);
            cap.position.y = 0.68;
            itemMeshGroup.add(cap);
            break;
          }
          case "cafe-gourmet": {
            const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.42, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }));
            mug.position.y = 0.21;
            mug.castShadow = true;
            itemMeshGroup.add(mug);
            const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 16), chocolateMat);
            coffee.position.y = 0.38;
            itemMeshGroup.add(coffee);
            break;
          }
          case "vinho-tinto": {
            const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.8, 18), wineGlassMat);
            bottleBody.position.y = 0.4;
            bottleBody.castShadow = true;
            itemMeshGroup.add(bottleBody);
            const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.45, 16), wineGlassMat);
            neck.position.y = 0.95;
            itemMeshGroup.add(neck);
            const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 14), redWaxMat);
            wax.position.y = 1.18;
            itemMeshGroup.add(wax);
            itemMeshGroup.scale.set(0.9, 0.9, 0.9);
            break;
          }
          case "espumante-mini": {
            const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.6, 16), glassMat);
            bottle.position.y = 0.3;
            bottle.castShadow = true;
            itemMeshGroup.add(bottle);
            const foilNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.35, 14), goldFoilMat);
            foilNeck.position.y = 0.72;
            itemMeshGroup.add(foilNeck);
            break;
          }

          // --- MIMOS ---
          case "urso-medio": {
            const body = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), bearMat);
            body.position.y = 0.32;
            body.scale.set(1, 1.1, 0.9);
            body.castShadow = true;
            itemMeshGroup.add(body);
            const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), bearMat);
            head.position.y = 0.75;
            head.castShadow = true;
            itemMeshGroup.add(head);

            [-0.22, 0.22].forEach((x) => {
              const ear = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), bearMat);
              ear.position.set(x, 0.96, 0);
              itemMeshGroup.add(ear);
            });
            const snout = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), new THREE.MeshStandardMaterial({ color: 0xffecb3 }));
            snout.position.set(0, 0.72, 0.22);
            itemMeshGroup.add(snout);
            break;
          }
          case "rosas-buque": {
            for (let i = 0; i < 5; i++) {
              const rose = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), rosePetalMat);
              rose.position.set(Math.cos(i * 1.2) * 0.15, 0.35 + (i % 2) * 0.08, Math.sin(i * 1.2) * 0.15);
              rose.castShadow = true;
              itemMeshGroup.add(rose);
            }
            const wrap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.5, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xfff0f5, roughness: 0.6 }));
            wrap.position.y = 0.15;
            wrap.rotation.x = Math.PI;
            itemMeshGroup.add(wrap);
            break;
          }
          case "caneca-foto": {
            const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.48, 18), new THREE.MeshStandardMaterial({ color: 0xff4081, roughness: 0.3 }));
            mug.position.y = 0.24;
            mug.castShadow = true;
            itemMeshGroup.add(mug);
            const heart = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), new THREE.MeshStandardMaterial({ color: 0xffffff }));
            heart.position.set(0, 0.24, 0.25);
            itemMeshGroup.add(heart);
            break;
          }
          case "vela-aromatica": {
            const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 16), glassMat);
            glass.position.y = 0.18;
            glass.castShadow = true;
            itemMeshGroup.add(glass);
            const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.28, 16), new THREE.MeshStandardMaterial({ color: 0xfff8dc, roughness: 0.4 }));
            wax.position.y = 0.15;
            itemMeshGroup.add(wax);
            const flame = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 10), new THREE.MeshBasicMaterial({ color: 0xff9800 }));
            flame.position.y = 0.36;
            itemMeshGroup.add(flame);
            break;
          }
          case "cartao-afetivo": {
            const card = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.02), new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.5 }));
            card.position.set(0, 0.45, -0.2);
            card.rotation.x = -0.15;
            card.castShadow = true;
            itemMeshGroup.add(card);
            const bow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), roseGoldMat);
            bow.position.set(0, 0.45, -0.18);
            itemMeshGroup.add(bow);
            break;
          }
        }

        itemMeshGroup.scale.set(0.01, 0.01, 0.01);
        itemsGroup.add(itemMeshGroup);
      });
    }

    buildBase(selectedBase?.id);
    buildItems();

    // --- INTERACTIVITY & DRAG ORBIT ---
    let isDragging = false;
    let previousPointerX = 0;
    let previousPointerY = 0;
    let targetRotationY = -0.3;
    let targetRotationX = 0.15;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      previousPointerX = e.clientX;
      previousPointerY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousPointerX;
      const deltaY = e.clientY - previousPointerY;

      targetRotationY += deltaX * 0.008;
      targetRotationX += deltaY * 0.004;

      targetRotationX = Math.max(0.02, Math.min(0.65, targetRotationX));

      previousPointerX = e.clientX;
      previousPointerY = e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const resetCamera = () => {
      targetRotationY = -0.3;
      targetRotationX = 0.15;
    };
    resetCameraRef.current = resetCamera;

    container.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    // --- RESIZE ---
    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      const isMobile = width < 480;
      camera.position.z = isMobile ? 7.2 : 5.8;
      camera.position.y = isMobile ? 2.2 : 1.7;
      camera.lookAt(0, 0.1, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      stage.rotation.y += (targetRotationY - stage.rotation.y) * 0.08;
      stage.rotation.x += (targetRotationX - stage.rotation.x) * 0.08;

      if (!reducedMotion && !isDragging) {
        stage.position.y = Math.sin(elapsedTime * 1.2) * 0.06;
      }

      itemsGroup.children.forEach((child) => {
        if (child.scale.x < 1) {
          const s = child.scale.x + (1 - child.scale.x) * 0.12;
          child.scale.set(s, s, s);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      container.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      renderer.dispose();
      renderer.domElement.remove();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) obj.geometry.dispose();
      });
      [
        wickerMat,
        woodMat,
        darkWoodMat,
        luxuryBoxMat,
        roseGoldMat,
        brassMat,
        glassMat,
        breadMat,
        chocolateMat,
        goldFoilMat,
        fruitRedMat,
        fruitGreenMat,
        cheeseMat,
        wineGlassMat,
        redWaxMat,
        bearMat,
        rosePetalMat,
      ].forEach((mat) => mat.dispose());
    };
  }, [selectedBase, selectedGourmet, selectedDrinks, selectedExtras, hasCard]);

  return (
    <div className="basket-3d-wrapper">
      <div className="basket-3d-badge">
        <Sparkles size={14} />
        <span>Preview 3D Interativo ({totalItemsCount} {totalItemsCount === 1 ? "item" : "itens"})</span>
      </div>

      <div ref={containerRef} className="basket-3d-canvas-container" title="Clique e arraste para girar a cesta 3D" />

      <div className="basket-3d-hint">
        <span><Eye size={12} /> Arraste para girar em 360°</span>
        <button
          type="button"
          className="basket-3d-reset-btn"
          onClick={() => resetCameraRef.current()}
          title="Resetar ângulo da câmera"
        >
          <RotateCcw size={12} /> Restaurar Visão
        </button>
      </div>
    </div>
  );
}
