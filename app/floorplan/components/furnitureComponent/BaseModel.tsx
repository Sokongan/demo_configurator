import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useEffect, useRef } from 'react';
import { ModelProps } from '../../lib/types';
import { useThree } from '@react-three/fiber';

import { GLTF } from 'three-stdlib';

type GLTFResult = GLTF & {
  nodes: { [key: string]: THREE.Mesh };
  materials: { [key: string]: THREE.Material };
};


type BaseModelProps = ModelProps & {
  meshKeys: string[];
  modelPath: string;
  position: [number, number, number];
  rotation?: [number, number, number]; // [x, y, z] in radians
  name: any;
};

export default function BaseModel({
  width,
  height,
  depth,
  meshKeys,
  modelPath,
  position,
  name,
  rotation,
  ...props
}: BaseModelProps) {
  const { nodes, materials } = useGLTF(modelPath) as unknown as GLTFResult;
  const groupRef = useRef<THREE.Group>(null);
  const objectSize = useRef(new THREE.Vector3());
  const { invalidate } = useThree(); // Add this

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    group.scale.set(1, 1, 1);
    group.updateWorldMatrix(true, true);

    const box = new THREE.Box3().setFromObject(group);
    const size = new THREE.Vector3();
    box.getSize(size);
    if (size.length() === 0) return;

    const scale = Math.min(
      (width / 2) / size.x,
      (height / 2) / size.y,
      (depth / 2) / size.z
    );
    group.scale.setScalar(scale);
    objectSize.current.set(size.x * scale, size.y * scale, size.z * scale);

    invalidate(); // Force re-render after scale change

  }, [width, height, depth, invalidate]);

  return (
    <group
      ref={groupRef}
      {...props}
      dispose={null}
      position={position}
      rotation={rotation} // single prop instead of rotateX/Y/Z
    >
      {meshKeys.map(
        (key) =>
          nodes[key]?.geometry && (
            <mesh
              key={key}
              geometry={nodes[key].geometry}
              material={materials.name}
              
            />
          )
      )}
    </group>

  );
}