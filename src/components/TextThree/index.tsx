import { useMediaQuery } from "@/app/hooks/useMediaQuery";
import { Text } from "@react-three/drei";
import { MeshLambertMaterial } from "three";

export function ThreeText({
  sentence,
  color = "white",
}: {
  sentence: string ;
  color?: string;
}) {
  const words = sentence.toUpperCase().split(" ");

  const material = new MeshLambertMaterial();
  const isDesktop = useMediaQuery("(min-width: 950px)", true);

  return words.map((word: string, wordIndex: number) => (
    <Text
      key={`${wordIndex}-${word}`}
      scale={isDesktop ? 1 : 0.5}
      color={color}
      material={material}
      font="/fonts/Alpino-Variable.woff"
      fontWeight={900}
      anchorX={"center"}
      anchorY={"middle"}
      characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ!,.?'"
    >
      {word}
    </Text>
  ));
}
