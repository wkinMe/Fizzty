"use client";

import { Cloud, Clouds, Environment } from "@react-three/drei";
import FloatingSodaCan from "@/components/FloatingSodaCan";
import { useRef } from "react";
import { Group, MeshBasicMaterial } from "three";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { Content } from "@prismicio/client";
import { ThreeText } from "@/components/TextThree";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Props {
  sentence: string | null;
  flavor: Content.DivingCanSliceDefaultPrimary["flavor"];
}

export default function Scene({ sentence, flavor }: Props) {
  const groupRef = useRef<Group>(null);
  const canRef = useRef<Group>(null);
  const wordsRef = useRef<Group>(null);

  const ANGLE = 75 * (Math.PI / 180);

  const getXPosition = (distance: number) => distance * Math.cos(ANGLE);
  const getYPosition = (distance: number) => distance * Math.sin(ANGLE);

  const getXYPositions = (distance: number) => ({
    x: getXPosition(distance),
    y: getYPosition(-1 * distance),
  });

  useGSAP(() => {
    if (!groupRef.current || !canRef.current || !wordsRef.current) return;

    // Set initial positions
    gsap.set(canRef.current.position, {
      ...getXYPositions(-4),
    });

    gsap.set(
      wordsRef.current.children.map((word) => word.position),
      { ...getXYPositions(7), z: 2 },
    );

    // Spinning can
    gsap.to(canRef.current.rotation, {
      y: Math.PI * 2,
      duration: 1.7,
      repeat: -1,
      ease: "none",
    });

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".skydive",
        pin: true,
        start: "top top",
        end: "+=2000",
        scrub: 1.5,
      },
    });

    scrollTl
      .to("body", {
        backgroundColor: "#C0F0F5",
        overwrite: "auto",
        duration: 0.1,
      })
      .to(canRef.current.position, {
        x: 0,
        y: 0,
        duration: 0.3,
        ease: "back.out(1.7)",
      })
      .to(
        wordsRef.current.children.map((word) => word.position),
        {
          keyframes: [
            { x: 0, y: 0, z: -1 },
            { ...getXYPositions(-7), z: -7 },
          ],
          stagger: 0.3,
        },
        0,
      )
      .to(canRef.current.position, {
        ...getXYPositions(4),
        duration: 0.5,
        ease: "back.in(1.7)",
      });
  });

  return (
    <group ref={groupRef}>
      <group rotation={[0, 0, 0.5]}>
        <FloatingSodaCan
          ref={canRef}
          flavor={flavor}
          rotationIntensity={0}
          floatIntensity={3}
          floatSpeed={3}
        >
          <pointLight intensity={30} color="#8C0413" decay={0.6} />
        </FloatingSodaCan>
      </group>
      <group ref={wordsRef}>
        <ThreeText sentence={sentence || ""} />
      </group>
      <ambientLight intensity={2} color="#9DDEFA" />
      <Environment files={"/hdr/field.hdr"} environmentIntensity={1.5} />
    </group>
  );
}
