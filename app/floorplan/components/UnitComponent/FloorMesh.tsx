'use client';
import { useTexture } from '@react-three/drei';
import { FC, useMemo } from 'react';
import * as THREE from 'three';
import { MeshProps } from '../../lib/types';
import { useFloorTexture } from '../../context/texture/floorTexture/TextureProvider';

interface FloorMeshProps extends MeshProps {
  textureKey: 'floor1' | 'floor2';
}

export const FloorMesh: FC<FloorMeshProps> = ({ width, height, depth, ...props }) => {
  const { floor } = useFloorTexture();

  // Load textures individually
  const floor1Texture = useTexture({
    map: '/texture/floor/01/01_basecolor.png',
    normalMap: '/texture/floor/01/01_normal.png',
    roughnessMap: '/texture/floor/01/01_roughness.png',
  });

  const floor2Texture = useTexture({
    map: '/texture/walls/02/02_basecolor.jpg',
    normalMap: '/texture/walls/02/02_normal.jpg',
    roughnessMap: '/texture/walls/02/02_roughness.jpg',
    aoMap: '/texture/walls/02/02_ambientOcclusion.jpg',
  });

  // Memoize the map so its reference doesn't change
  const textureMap = useMemo(
    () => ({
      floor1: floor1Texture,
      floor2: floor2Texture,
    }),
    [floor1Texture, floor2Texture]
  );

  const texture = textureMap[floor];

  // Apply wrap & repeat once
  useMemo(() => {
    Object.values(textureMap).forEach((tex) => {
      if (tex instanceof THREE.Texture) {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(0, 0);
      }
    });
  }, [textureMap]);

  return (
    <group {...props}>
      {/* Floor grid */}
      <gridHelper args={[50, 10, 'red', '#888888']} position={[0, -1.3, 0]} />
      {/* Floor mesh */}
      <mesh position={[0, -height / 2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial {...texture} side={THREE.FrontSide} />
      </mesh>
    </group>
  );
};
