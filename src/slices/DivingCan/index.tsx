"use client";

import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { Bounded } from "@/components/Bounded";
import { Environment, View } from "@react-three/drei";
import Scene from "./components/Scene";

/**
 * Props for `DivingCan`.
 */
export type DivingCanProps = SliceComponentProps<Content.DivingCanSlice>;

/**
 * Component for "DivingCan" Slices.
 */
const DivingCan: FC<DivingCanProps> = ({ slice }) => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="skydive h-screen"
    >
      <View className="h-screen w-screen">
        <Scene sentence={slice.primary.sentence} flavor={slice.primary.flavor} />
      </View>
    </Bounded>
  );
};

export default DivingCan;
