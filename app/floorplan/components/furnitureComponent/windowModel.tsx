'use client';
import { Suspense, useMemo } from "react";
import { ModelProps } from "../../lib/types";
import BaseModel from "./BaseModel";

// Map base positions for each studio unit


type SofaModelProps = ModelProps & {
  roomId: string; // Add roomId prop to identify which studio
};


// Dynamically get the position

export default function WindowModel({ width, height, depth, roomId, ...props }: SofaModelProps) {
  const nodes = ['Body_Courtyard_Template002_Window_reference_smd_mesh_0'];
  const path = './model/window.gltf';
const basePositionsByStudio: Record<string, [number, number, number]> = {
  studio1: [0, 0, -depth / 2 + 0.005], // Add a tiny offset for Z-fighting
  studio2: [0, 0, -depth / 2 + 0.005],
  studio3: [0, 0, -depth / 2 + 0.005],
  studio4: [0, 0, -depth / 2 + 0.005 ],
};

const dynamicPosition: [number, number, number] = useMemo(() => {
  // Use the negative Z for the front wall
  return basePositionsByStudio[roomId] ?? [0, 0, -depth / 2 + 0.005]; 
}, [roomId, depth]);
const rotation: [number, number, number] = useMemo(() => {
  return [0, Math.PI, 0]; // Rotate 180° around Y to face the room
}, []);
  return (
    <Suspense fallback={null}>
      <BaseModel
             rotation={[0, 1.5, 0]} name={nodes[0]}
              {...props}
              width={width}
              height={height}
              depth={depth}
              meshKeys={nodes}
              modelPath={path}
              position={dynamicPosition}      />
    </Suspense>
  );
}
