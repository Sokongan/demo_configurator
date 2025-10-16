
'use client';
import { ReactNode } from 'react';
import { WallTextureProvider } from './wallTexture/TextureProvider';
import { FloorTextureProvider } from './floorTexture/TextureProvider';
import { CeilingTextureProvider } from './ceilingTexture/TextureProvider';


export const TextureProvider = ({ children }: { children: ReactNode }) => (
  <WallTextureProvider>
    <FloorTextureProvider>
      <CeilingTextureProvider>
        {children}
      </CeilingTextureProvider>
    </FloorTextureProvider>
  </WallTextureProvider>
);
