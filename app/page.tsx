'use client'
import React, { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Box, DragControls, useCursor } from '@react-three/drei'; // FIX: Removed GridHelper from drei import
import * as THREE from 'three';

// --- ROOM/CONTAINER CONFIGURATION (These are your 'width', 'height', 'depth' props) ---
const ROOM_WIDTH = 5;
const ROOM_HEIGHT = 4;
const ROOM_DEPTH = 8;
const INITIAL_OBJECT_SIZE = 1; // Initial side length of the object before scaling

/**
 * Renders the bounding box (Room)
 */
function BoundingBox() {
  return (
    <Box args={[ROOM_WIDTH, ROOM_HEIGHT, ROOM_DEPTH]} position={[0, 0, 0]}>
      <meshStandardMaterial color="#4dabf7" wireframe transparent opacity={0.3} />
    </Box>
  );
}

/**
 * Simulates your GLTF Model with dynamic scaling and drag limits.
 * We use a Box here, but the logic applies directly to your <group> from useGLTF.
 */
function DraggableModel() {
  const meshRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [scaled, setScaled] = useState(false);
  
  // Stores the calculated size of the object *after* scaling
  const objectSize = useRef(new THREE.Vector3(0, 0, 0));
  
  // Set initial position (e.g., centered on the floor)
  const initialPosition = [0, -ROOM_HEIGHT / 2 + INITIAL_OBJECT_SIZE / 2, 0];
  const currentPosition = useRef(new THREE.Vector3(...initialPosition));

  useCursor(hovered);

  /** --- Scale the model once and calculate its final size --- */
  useEffect(() => {
    const group = meshRef.current;
    if (!group) return;

    // 1. Calculate bounding box of the original geometry (size is 1x1x1)
    const box = new THREE.Box3().setFromObject(group);
    const size = new THREE.Vector3();
    box.getSize(size);

    // 2. Determine a scale factor (e.g., we want it to be 2 units wide)
    const targetScale = 2 / size.x;
    
    // 3. Apply scale
    (group as THREE.Mesh).scale.setScalar(targetScale);
    (group as THREE.Mesh).updateWorldMatrix(true, true);
    
    // 4. Calculate and store the FINAL scaled size
    objectSize.current.set(size.x * targetScale, size.y * targetScale, size.z * targetScale);
    
    // 5. Adjust vertical position to sit on the floor
    (group as THREE.Mesh).position.y = -ROOM_HEIGHT / 2 + objectSize.current.y / 2;

    setScaled(true);
  }, []);

  /** --- Compute drag boundaries based on room and object size --- */

  // Container Half Dimensions
  const containerHalfX = ROOM_WIDTH / 2;
  const containerHalfY = ROOM_HEIGHT / 2;
  const containerHalfZ = ROOM_DEPTH / 2;
  
  // Object Half Dimensions (Must wait for scaling)
  const objectHalfSizeX = scaled ? objectSize.current.x / 2 : 0;
  const objectHalfSizeY = scaled ? objectSize.current.y / 2 : 0;
  const objectHalfSizeZ = scaled ? objectSize.current.z / 2 : 0;

  // Max center position allowed
  const maxLimitX = containerHalfX - objectHalfSizeX;
  const maxLimitY = containerHalfY - objectHalfSizeY;
  const maxLimitZ = containerHalfZ - objectHalfSizeZ;
  
  // Y limit: Since the object is always on the floor, we only need to constrain Z and X.
  // The y position is fixed to the floor plane (Y = -ROOM_HEIGHT/2 + ObjectHalfY)
  const fixedY = -ROOM_HEIGHT / 2 + objectHalfSizeY;

  const dragLimits = scaled 
    ? ([
        [-maxLimitX, maxLimitX], // X-axis limits
        [0, 0],        // Y-axis fixed to floor height
        [-maxLimitZ, maxLimitZ], // Z-axis limits
      ] as [[number, number] | undefined, [number, number] | undefined, [number, number] | undefined]
)
    : undefined;

  return (
    <DragControls 
      dragLimits={dragLimits} axisLock='y'
      // Since the dragLimits handle the position constraint, we don't need an onDrag handler
    >
      <Box 
        ref={meshRef}
        args={[INITIAL_OBJECT_SIZE, INITIAL_OBJECT_SIZE, INITIAL_OBJECT_SIZE]} 
        position={currentPosition.current}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial color={hovered ? "#ffaa00" : "#ff6b6b"} roughness={0.5} metalness={0.8} />
      </Box>
    </DragControls>
  );
}

export default function App() {
  const gridDivisions = 10;
  return (
    <div style={{ width: '100%', height: '100vh', background: '#282a36' }}>
      <Canvas camera={{ position: [7, 7, 7], fov: 50 }}>
        <color attach="background" args={['#282a36']} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#bd93f9" />
        
        <BoundingBox />
        
        {/*
          GRID HELPER:
          FIX: Used the native three.js JSX element <gridHelper /> instead of importing from drei.
          1. Size: Use the container's width/depth for the grid dimensions.
          2. Position: Move the grid down to the floor of the container (-ROOM_HEIGHT / 2).
          3. Color: Use colors that match the scene.
        */}
        <gridHelper 
          args={[ROOM_WIDTH, gridDivisions, '#50fa7b', '#44475a']} 
          position={[0, -ROOM_HEIGHT / 2, 0]}
        />
        
        <DraggableModel />
        
        <OrbitControls 
          enableDamping 
          dampingFactor={0.05} 
          screenSpacePanning={false}
          makeDefault 
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}
