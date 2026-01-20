import { Float } from "@react-three/drei";
import { Flavor, SodaCan } from "../SodaCan";
import { Group } from "three";
import { RefObject } from "react";

type Props = {
  ref?: RefObject<Group | null>;
  flavor?: Flavor;
  floatSpeed?: number;
  rotationIntensity?: number;
  floatIntensity?: number;
  floatingRange?: [number, number];
  children?: React.ReactNode;
};

export default function FloatingSodaCan({
  ref,
  flavor = "blackCherry",
  floatSpeed = 1.5,
  rotationIntensity = 1,
  floatIntensity = 1,
  floatingRange = [-0.1, 0.1],
  children,
  ...props
}: Props) {
  return (
    <group ref={ref} {...props}>
      <Float
        speed={floatSpeed}
        rotationIntensity={rotationIntensity}
        floatingRange={floatingRange}
        floatIntensity={floatIntensity}
      >
        <SodaCan flavor={flavor} />
      </Float>
      {children}
    </group>
  );
}
