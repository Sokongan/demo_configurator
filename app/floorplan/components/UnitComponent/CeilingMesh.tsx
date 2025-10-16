'use client';
import { useTexture } from '@react-three/drei';
import { FC, useMemo } from 'react';
import * as THREE from 'three';
import { MeshProps } from '../../lib/types';
import { useCeilingTexture } from '../../context/texture/ceilingTexture/TextureProvider';

interface CeilingMeshProps extends MeshProps {
  textureKey: 'ceiling1' | 'ceiling2';
}

export const CeilingMesh: FC<CeilingMeshProps> = ({ width, height, depth, ...props }) => {
  const { ceiling, ceilingColor } = useCeilingTexture();

  // Load textures once
  const ceiling1Texture = useTexture({
    map: '/texture/ceiling/01/01_basecolor.jpg',
    normalMap: '/texture/ceiling/01/01_normal.jpg',
    roughnessMap: '/texture/ceiling/01/01_roughness.jpg',
    aoMap: '/texture/ceiling/01/01_ambientOcclusion.jpg',
  });

  const ceiling2Texture = useTexture({
    map: '/texture/walls/02/02_basecolor.jpg',
    normalMap: '/texture/walls/02/02_normal.jpg',
    roughnessMap: '/texture/walls/02/02_roughness.jpg',
    aoMap: '/texture/walls/02/02_ambientOcclusion.jpg',
  });

  // Memoize the texture map
  const textureMap = useMemo(
    () => ({
      ceiling1: ceiling1Texture,
      ceiling2: ceiling2Texture,
    }),
    [ceiling1Texture, ceiling2Texture]
  );

  const texture = textureMap[ceiling];

  // Apply wrap and repeat once
  useMemo(() => {
    Object.values(textureMap).forEach((tex) => {
      if (tex instanceof THREE.Texture) {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(0, 0);
      }
    });
  }, [textureMap]);

  return (
    <mesh {...props} position={[0, height / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial
        {...texture}
        side={THREE.FrontSide}
        color={new THREE.Color(ceilingColor)}
      />
    </mesh>
  );
};
