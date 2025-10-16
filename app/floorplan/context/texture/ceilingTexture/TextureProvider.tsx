'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

export type CeilingTextureKey = 'ceiling1' | 'ceiling2';

interface CeilingTextureContextState {
  ceiling: CeilingTextureKey;
  setCeiling: (key: CeilingTextureKey) => void;
  ceilingColor: string;
  setCeilingColor: (color: string) => void;
}

const CeilingTextureContext = createContext<CeilingTextureContextState | null>(null);

export const CeilingTextureProvider = ({ children }: { children: ReactNode }) => {
  const [ceiling, setCeiling] = useState<CeilingTextureKey>('ceiling1');
  const [ceilingColor, setCeilingColor] = useState<string>('#ffffff');
  return (
    <CeilingTextureContext.Provider value={{ ceiling, setCeiling, ceilingColor, setCeilingColor}}>
      {children}
    </CeilingTextureContext.Provider>
  );
};

export const useCeilingTexture = (): CeilingTextureContextState => {
  const ctx = useContext(CeilingTextureContext);
  if (!ctx) throw new Error('useCeilingTexture must be used within CeilingTextureProvider');
  return ctx;
};
