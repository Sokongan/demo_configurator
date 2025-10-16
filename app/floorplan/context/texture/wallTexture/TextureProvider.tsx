'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

export type WallTextureKey = 'wall1' | 'wall2' | 'wall3' | 'wall4';

interface WallTextureContextState {
  wall: WallTextureKey;
  setWall: (key: WallTextureKey) => void;
  wallColor: string;
  setWallColor: (color: string) => void;
}

const WallTextureContext = createContext<WallTextureContextState | null>(null);

export const WallTextureProvider = ({ children }: { children: ReactNode }) => {
  const [wall, setWall] = useState<WallTextureKey>('wall1');
  const [wallColor, setWallColor] = useState<string>('#ffffff');

  return (
    <WallTextureContext.Provider value={{ wall, setWall, wallColor, setWallColor }}>
      {children}
    </WallTextureContext.Provider>
  );
};

export const useWallTexture = (): WallTextureContextState => {
  const ctx = useContext(WallTextureContext);
  if (!ctx) throw new Error('useWallTexture must be used within WallTextureProvider');
  return ctx;
};
