"use client";

import { useRef, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { useSpring, animated } from "@react-spring/three";
import * as THREE from "three";

interface CharacterProps {
  isOpen: boolean;
  onClick: () => void;
}

export function Character({ isOpen, onClick }: CharacterProps) {
  const { scene } = useGLTF("/character-optimized.glb", true);
  const followRef = useRef<THREE.Group>(null!);
  const bobRef = useRef<THREE.Group>(null!);

  const clonedScene = useMemo(() => scene.clone(), [scene]);

  const { posY } = useSpring({
    posY: isOpen ? 0.65 : 0,
    config: { mass: 1.5, tension: 120, friction: 14 },
  });

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Gentle floating bob
    if (bobRef.current) {
      bobRef.current.position.y = Math.sin(t * 1.2) * 0.015;
    }

    // Subtle mouse follow — small movements only, centered on facing the user
    if (followRef.current) {
      followRef.current.rotation.y = THREE.MathUtils.lerp(
        followRef.current.rotation.y,
        state.pointer.x * 0.15,
        0.03
      );
      followRef.current.rotation.x = THREE.MathUtils.lerp(
        followRef.current.rotation.x,
        -state.pointer.y * 0.08,
        0.03
      );
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <animated.group position-y={posY}>
      <group ref={followRef}>
        <group ref={bobRef}>
          <group
            onClick={handleClick}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            <primitive
              object={clonedScene}
              scale={1.2}
              position={[0, -0.1, 0]}
              rotation={[0, -Math.PI / 2, 0]}
            />
          </group>
        </group>
      </group>
    </animated.group>
  );
}

useGLTF.preload("/character-optimized.glb", true);
