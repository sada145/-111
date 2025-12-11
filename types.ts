export enum OrnamentType {
  SPHERE = 'SPHERE',
  DIAMOND = 'DIAMOND',
  STAR = 'STAR'
}

export enum MaterialType {
  GOLD = 'GOLD',
  EMERALD = 'EMERALD',
  PEARL = 'PEARL'
}

export interface TreeConfig {
  height: number;
  radius: number;
  spiralCount: number;
  density: number;
}

export interface GeneratedGreeting {
  text: string;
  tone: string;
}
