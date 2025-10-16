'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { FloorPlanData, FloorRoom } from '../lib/types';
import { WallMesh } from './UnitComponent/WallMesh';
import { FloorMesh } from './UnitComponent/FloorMesh';
import React from 'react';
import { CeilingMesh } from './UnitComponent/CeilingMesh';
import SofaModel from './furnitureComponent/sofaModel';
import { Vector3 } from 'three';
import * as THREE from 'three'
import WindowModel from './furnitureComponent/windowModel';





interface FloorPlanSceneProps {
  plan: FloorPlanData;
}

const parseFloorPlanTo3D = (rooms: FloorRoom[]) =>
  rooms.map((room) => ({
    ...room,
    position: new Vector3(...room.position),
    ref: React.createRef<THREE.Group>(), // ← Room ref for drag alignment
  }));
export default function FloorPlanScene({ plan }: FloorPlanSceneProps) {
  const rooms = parseFloorPlanTo3D(plan.rooms);

  if (!rooms.length) return null;
  const main = rooms[0]; // current selected room
  return (
    <Canvas
      shadows
      camera={{ position: [main.width, main.height / 2, 0], fov: 65 }}
      style={{ background: '#f0f0f0' }}
      frameloop="demand"

    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 20, 10]} intensity={2} castShadow />
      <OrbitControls
        makeDefault
        target={[0, main.height / 2, 0]}
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
        enablePan={false}
        enableZoom={true}
      />
  
      {rooms.map((room) => (

        <group key={room.id} ref={room.ref} position={[room.position.x, room.position.y, room.position.z]}>
          <SofaModel width={room.width} height={room.height} depth={room.depth} roomId={room.id} />
        
          <WallMesh width={room.width} height={room.height} depth={room.depth} textureKey={'wall1'} />

          <FloorMesh width={room.width} height={room.height} depth={room.depth} textureKey={'floor1'} />

          <CeilingMesh width={room.width} height={room.height} depth={room.depth} textureKey={'ceiling1'} />
        </group>
      ))}

    </Canvas>
  );
}
