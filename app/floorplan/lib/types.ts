// lib/types.ts
import { JSX } from 'react';
import * as THREE from 'three';

export interface TextureSet {
  map?: THREE.Texture;
  normalMap?: THREE.Texture;
  roughnessMap?: THREE.Texture;
  aoMap?: THREE.Texture;
  displacementMap?: THREE.Texture;
  [key: string]: THREE.Texture | undefined;
}

export interface FloorRoom {
  id: string;
  name: string;
  width: number;
  depth: number;
  height: number;
  position: [number, number, number];
  textureSet?: string;
}

export interface FloorPlanData {
  rooms: FloorRoom[];
}

export type MeshProps = {
  width: number;
  height: number;
  depth: number;
};

// types.ts
export type ModelProps = {
  width: number;
  height: number;
  depth: number;
};

