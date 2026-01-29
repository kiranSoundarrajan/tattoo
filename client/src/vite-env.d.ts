// src/vite-env.d.ts (create this file)
/// <reference types="vite/client" />

interface ImportMeta {
  readonly hot: {
    accept: (callback?: () => void) => void
    dispose: (callback: () => void) => void
    decline: () => void
    invalidate: () => void
    on: (event: string, callback: (...args: any[]) => void) => void
  }
  readonly env: ImportMetaEnv
}