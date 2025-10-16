'use client';
import { FC, useMemo } from 'react';
import * as THREE from 'three';
import { MeshProps } from '../../lib/types';
import { useTexture } from '@react-three/drei';
import { useWallTexture } from '../../context/texture/wallTexture/TextureProvider';
import WindowModel from '../furnitureComponent/windowModel';
import * as ThreeCSG from 'three-csg-ts';
const { CSG } = ThreeCSG;

interface WallMeshProps extends MeshProps {
  textureKey: 'wall1' | 'wall2' | 'wall3' | 'wall4';
}

export const WallMesh: FC<WallMeshProps> = ({ width, height, depth }) => {
  const { wall, wallColor } = useWallTexture();

  // Load textures individually
  const wall1Texture = useTexture({ normalMap: '/texture/walls/01/01_normal.png', roughnessMap: '/texture/walls/01/01_roughness.png' });
  const wall2Texture = useTexture({
    map: '/texture/walls/02/02_basecolor.jpg',
    normalMap: '/texture/walls/02/02_normal.jpg',
    roughnessMap: '/texture/walls/02/02_roughness.jpg',
    aoMap: '/texture/walls/02/02_ambientOcclusion.jpg',
  });
  const wall3Texture = useTexture({
    map: '/texture/walls/04/04_COLOR.jpg',
    normalMap: '/texture/walls/04/04_NORM.jpg',
    roughnessMap: '/texture/walls/04/04_ROUGH.jpg',
    aoMap: '/texture/walls/04/04_OCC.jpg',
  });
  const wall4Texture = useTexture({
    map: '/texture/walls/05/05_COLOR.jpg',
    normalMap: '/texture/walls/05/05_NORM.jpg',
    roughnessMap: '/texture/walls/05/05_ROUGH.jpg',
    aoMap: '/texture/walls/05/05_OCC.jpg',
  });

  // Memoize the texture map
  const textureMap = useMemo(
    () => ({
      wall1: wall1Texture,
      wall2: wall2Texture,
      wall3: wall3Texture,
      wall4: wall4Texture,
    }),
    [wall1Texture, wall2Texture, wall3Texture, wall4Texture]
  );

  const texture = textureMap[wall];

  // Apply wrapping & repeat
  useMemo(() => {
    Object.values(textureMap).forEach((tex) => {
      if (tex instanceof THREE.Texture) {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(0, 0);
      }
    });
  }, [textureMap]);

  // Wall with window hole geometry
  const wallWithHoleGeom = useMemo(() => {
    const wallGeom = new THREE.BoxGeometry(width, height, 0.01);
    const windowGeom = new THREE.BoxGeometry(0.8, 1.4, 0.02);
    const wallMesh = new THREE.Mesh(wallGeom);
    const windowMesh = new THREE.Mesh(windowGeom);

    const resultCSG = CSG.subtract(wallMesh, windowMesh);
    return resultCSG.geometry;
  }, [width, height]);

  return (
    <group>
      {/* FRONT WALL */}
      <mesh position={[0, 0, -depth / 2]} geometry={wallWithHoleGeom}>
        <meshStandardMaterial {...texture} color={new THREE.Color(wallColor)} />
      </mesh>

      <WindowModel width={width} height={height} depth={depth} roomId={''} />

      {/* BACK WALL */}
      <mesh position={[0, 0, depth / 2]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial {...texture} color={new THREE.Color(wallColor)} />
      </mesh>

      {/* LEFT WALL */}
      <mesh position={[-width / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial {...texture} color={new THREE.Color(wallColor)} />
      </mesh>

      {/* RIGHT WALL */}
      <mesh position={[width / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial {...texture} color={new THREE.Color(wallColor)} />
      </mesh>
    </group>
  );
};
