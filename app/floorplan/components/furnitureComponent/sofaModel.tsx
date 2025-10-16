'use client';
import { Suspense, useMemo } from "react";
import { ModelProps } from "../../lib/types";
import BaseModel from "./BaseModel";

// Map base positions for each studio unit
const basePositionsByStudio: Record<string, [number, number, number]> = {
  studio1: [0.3, -1.5, 2],   // Small studio - closer to wall
  studio2: [1.3, -1.5, 2],   // Medium studio
  studio3: [1.3, -1.5, 2.5],   // Large studio
  studio4: [1.3, -1.5, 3.5],   // Extra large studio - more space from wall
};

type SofaModelProps = ModelProps & {
  roomId: string; // Add roomId prop to identify which studio
};

export default function SofaModel({ width, height, depth, roomId, ...props }: SofaModelProps) {
  const nodes = ['Node155', 'Node156', 'Node157', 'Node158', 'Node159', 'Node160', 'Node161'];
  const path = './model/furniture.gltf';
  console.log(roomId)
  // Dynamically get the position for the given roomId
  const dynamicPosition = useMemo(() => {
    return basePositionsByStudio[roomId]; // fallback default
  }, [roomId]);

  return (
    <Suspense fallback={null}>
      <BaseModel
        name={'Sofa'} {...props}
        width={width}
        height={height}
        depth={depth}
        meshKeys={nodes}
        modelPath={path}
        position={dynamicPosition}      />
    </Suspense>
  );
}
