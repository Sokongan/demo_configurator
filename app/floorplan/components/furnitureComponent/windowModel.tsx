'use client';
import { Suspense, useMemo } from "react";
import { ModelProps } from "../../lib/types";
import BaseModel from "./BaseModel";

type WindowModelProps = ModelProps & {
  roomId: string;
};

// Map base positions for each studio unit (stable reference)
const basePositionsByStudio: Record<string, [number, number, number]> = {
  studio1: [0, 0, 0], // depth offset will be added dynamically
  studio2: [0, 0, 0],
  studio3: [0, 0, 0],
  studio4: [0, 0, 0],
};

export default function WindowModel({ width, height, depth, roomId, ...props }: WindowModelProps) {
  const nodes = ['Body_Courtyard_Template002_Window_reference_smd_mesh_0'];
  const path = './model/window.gltf';

  const dynamicPosition: [number, number, number] = useMemo(() => {
    const base = basePositionsByStudio[roomId] ?? [0, 0, 0];
    return [base[0], base[1], base[2] - depth / 2 + 0.005]; // front wall offset
  }, [roomId, depth]);

  return (
    <Suspense fallback={null}>
      <BaseModel
        name={nodes[0]} rotation={[0, 1.5, 0]}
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
