declare module 'canvas-confetti' {
  interface ConfettiOptions {
    particleCount?: number;
    angle?: number;
    spread?: number;
    startVelocity?: number;
    decay?: number;
    gravity?: number;
    drift?: number;
    flat?: boolean;
    ticks?: number;
    origin?: {
      x?: number;
      y?: number;
    };
    colors?: string[];
    shapes?: (string | Shape)[];
    scalar?: number;
    zIndex?: number;
    disableForReducedMotion?: boolean;
  }

  interface Shape {
    // Shape properties
  }

  interface ConfettiAPI {
    (options?: ConfettiOptions): Promise<void> | null;
    shapeFromPath(options: { path: string; matrix?: number[] }): Shape;
    shapeFromText(options: { 
      text: string; 
      scalar?: number; 
      color?: string; 
      fontFamily?: string; 
    }): Shape;
    Promise?: any;
  }

  const confetti: ConfettiAPI;
  export = confetti;
}
