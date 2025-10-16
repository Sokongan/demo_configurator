'use client';

import { useState } from 'react';
import FloorPlanScene from './components/FloorPlanScene';
import { FloorPlanData, FloorRoom } from './lib/types';
import { TextureProvider } from './context/texture/textureProvider';
import { useWallTexture } from './context/texture/wallTexture/TextureProvider';
import { useFloorTexture } from './context/texture/floorTexture/TextureProvider';
import { useCeilingTexture } from './context/texture/ceilingTexture/TextureProvider';



const studioUnits: FloorRoom[] = [
  {
    id: 'studio1',
    name: 'Small Studio (18 m²)',
    width: 3, // shorter wall
    depth: 6, // area/width = 18/3 = 6
    height: 3,
    position: [0, 1.5, 0],

  },
  {
    id: 'studio2',
    name: 'Medium Studio (30 m²)',
    width: 5,
    depth: 6, // 5*6 = 30
    height: 3,
    position: [0, 1.5, 0],

  },
  {
    id: 'studio3',
    name: 'Large Studio (40 m²)',
    width: 5,
    depth: 8, // 5*8 = 40
    height: 3,
    position: [0, 1.5, 0],
   
  },
  {
    id: 'studio4',
    name: 'Extra Large Studio (50 m²)',
    width: 5,
    depth: 10, // 5*10 = 50
    height: 3,
    position: [0, 1.5, 0],

  },
];

function calculateGridPositions(rooms: Omit<FloorRoom, 'position'>[]): FloorRoom[] {
  const FLOOR_BASE_Y = 0;

  return rooms.map(room => {
    const position: [number, number, number] = [
      0, // all share same base center
      FLOOR_BASE_Y + room.height / 2, // centered vertically
      0,
    ];
    return { ...room, position };
  });
}




const StudioControls = ({
  selectedRoomId,
  setSelectedRoomId,
  studioUnits,
}: {
  selectedRoomId: string;
  setSelectedRoomId: (id: string) => void;
  studioUnits: FloorRoom[];
}) => {

  const {wall, setWall, wallColor,setWallColor} = useWallTexture()
  const {floor,setFloor} = useFloorTexture()
  const {ceiling, setCeiling, ceilingColor, setCeilingColor} = useCeilingTexture()
  return (
    <div className="absolute top-4 left-4 z-10 bg-white p-4 rounded shadow-md text-black space-y-2">
      <div>
        <label className="font-semibold mr-2">Select Studio:</label>
        <select
          value={selectedRoomId}
          onChange={e => setSelectedRoomId(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1"
        >
          {studioUnits.map(unit => (
            <option key={unit.id} value={unit.id}>
              {unit.name}
            </option>
          ))}
        </select>
      </div>

      <div className="absolute top-12 left-0  bg-white p-4 rounded shadow-md text-black space-y-2">
        <label className="font-semibold mr-2">Wall Texture:</label>
        <select
          value={wall}
          onChange={(e) => setWall(e.target.value as any)}
          className="border border-gray-300 rounded px-2 py-1"
        >
          <option value="wall1">Wall 1</option>
          <option value="wall2">Wall 2</option>
          <option value="wall3">Wall 3</option>
          <option value="wall4">Wall 4</option>
        </select>

        <input
          type="color"
          value={wallColor}
          onChange={(e) => setWallColor(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1"
        />
      </div>

      <div className="absolute top-25 left-0  bg-white p-4 rounded shadow-md text-black space-y-2">
        <label className="font-semibold mr-2">Floor Texture:</label>
        <select
          value={floor}
          onChange={(e) => setFloor(e.target.value as any)}
          className="border border-gray-300 rounded px-2 py-1"
        >
          <option value="floor1">Floor 1</option>
          <option value="floor2">Floor 2</option>
          <option value="floor3">Floor 3</option>
          <option value="floor4">Floor 4</option>
        </select>
      </div>

       <div className="absolute top-40 left-0  bg-white p-4 rounded shadow-md text-black space-y-2">
        <label className="font-semibold mr-2">ceiling Texture:</label>
        <select
          value={ceiling}
          onChange={(e) => setCeiling(e.target.value as any)}
          className="border border-gray-300 rounded px-2 py-1"
        >
          <option value="ceiling1">Ceiling 1</option>
          <option value="ceiling2">Ceiling 2</option>
          <option value="ceiling3">Ceiling 3</option>
          <option value="ceiling3">Ceiling 4</option>
        </select>
           <input
          type="color"
          value={ceilingColor}
          onChange={(e) => setCeilingColor(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1"
        />
      </div>
    </div>
  );
};
export default function FloorPlanPage() {
  const [selectedRoomId, setSelectedRoomId] = useState(studioUnits[0].id);
  const positionedStudios = calculateGridPositions(studioUnits);
  const selectedRoom = positionedStudios.find(r => r.id === selectedRoomId)!;
  const plan: FloorPlanData = { rooms: [selectedRoom] }; // ✅ render only selected

  return (
    <TextureProvider>
      <div className="w-full h-screen relative">
        <StudioControls
          selectedRoomId={selectedRoomId}
          setSelectedRoomId={setSelectedRoomId}
          studioUnits={studioUnits}
        />
        <FloorPlanScene plan={plan} />
      </div>
    </TextureProvider>
  );
}
