// src/types/assets.d.ts
declare module '*.ttf' {
  const content: number;
  export default content;
}

declare module '*.otf' {
  const content: number;
  export default content;
}

declare module '*.png' {
  const value: number;
  export default value;
}

declare module '*.jpg' {
  const value: number;
  export default value;
}

declare module '*.jpeg' {
  const value: number;
  export default value;
}

declare module '*.svg' {
  const content: any;
  export default content;
}
