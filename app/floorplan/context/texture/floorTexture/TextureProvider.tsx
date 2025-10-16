'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

export type FloorTextureKey = 'floor1' | 'floor2';

interface FloorTextureContextState {
  floor: FloorTextureKey;
  setFloor: (key: FloorTextureKey) => void;
}

const FloorTextureContext = createContext<FloorTextureContextState | null>(null);

export const FloorTextureProvider = ({ children }: { children: ReactNode }) => {
  const [floor, setFloor] = useState<FloorTextureKey>('floor1');
  return (
    <FloorTextureContext.Provider value={{ floor, setFloor }}>
      {children}
    </FloorTextureContext.Provider>
  );
};

export const useFloorTexture = (): FloorTextureContextState => {
  const ctx = useContext(FloorTextureContext);
  if (!ctx) throw new Error('useFloorTexture must be used within FloorTextureProvider');
  return ctx;
};
