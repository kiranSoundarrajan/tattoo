import React, { Component, ErrorInfo, ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Camera, Pause, Play, RotateCcw, Move3d, AlertTriangle } from 'lucide-react';
import {
  PlacementConfig,
  SkinTonePreset,
  TattooTransform,
} from '../../constants/preview3d';
import ArmMesh from './ArmMesh';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled gracefully with fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
          <AlertTriangle className="w-10 h-10 text-amber-500 mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            3D View Unavailable
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm">
            WebGL could not initialize on this device or browser. Please enable hardware acceleration or try a modern browser.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

interface PreviewCanvasProps {
  placement: PlacementConfig;
  skinTone: SkinTonePreset;
  tattooImage: HTMLImageElement | null;
  transform: TattooTransform;
  isLoadingImage: boolean;
  imageError: string | null;
}

const useIsDarkMode = (): boolean => {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  return isDark;
};

const PreviewCanvas: React.FC<PreviewCanvasProps> = ({
  placement,
  skinTone,
  tattooImage,
  transform,
  isLoadingImage,
  imageError,
}) => {
  const isDark = useIsDarkMode();
  const [autoRotate, setAutoRotate] = useState(true);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleResetView = () => {
    controlsRef.current?.reset();
  };

  const handleSnapshot = () => {
    const canvas = containerRef.current?.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `ink-masters-3d-${placement.id}.png`;
    link.href = dataUrl;
    link.click();
  };

  const bgGradient = isDark
    ? 'radial-gradient(circle at 50% 35%, #1f2937 0%, #090d16 65%, #030712 100%)'
    : 'radial-gradient(circle at 50% 35%, #ffffff 0%, #eef1f5 62%, #dfe5ec 100%)';

  return (
    <div
      ref={containerRef}
      style={{ background: bgGradient }}
      className="relative w-full h-[460px] sm:h-[540px] lg:h-[640px] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-lg"
    >
      <WebGLErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.25, placement.defaultCameraZ], fov: 38 }}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
        >
          {/* Balanced studio 3-point lighting */}
          <ambientLight intensity={isDark ? 0.52 : 0.72} />
          <hemisphereLight
            args={[isDark ? '#cbd5e1' : '#ffffff', isDark ? '#0f172a' : '#d1d5db', isDark ? 0.45 : 0.55]}
          />
          <directionalLight
            position={[4, 5, 5]}
            intensity={isDark ? 1.55 : 1.3}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight
            position={[-4, 2, -3]}
            intensity={isDark ? 0.75 : 0.45}
            color={isDark ? '#f87171' : '#fff5eb'}
          />
          <pointLight position={[0, -2, 3]} intensity={isDark ? 0.35 : 0.25} color="#f1f5f9" />

          <ArmMesh
            placement={placement}
            skinTone={skinTone}
            tattooImage={tattooImage}
            transform={transform}
            autoRotate={autoRotate}
            isDark={isDark}
          />

          <ContactShadows
            position={[0, -placement.height / 2 - 0.36, 0]}
            opacity={isDark ? 0.6 : 0.35}
            scale={6}
            blur={2.2}
            far={4}
            color="#000000"
          />

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={2.4}
            maxDistance={7.5}
            minPolarAngle={Math.PI * 0.16}
            maxPolarAngle={Math.PI * 0.84}
            dampingFactor={0.07}
            enableDamping
          />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Top-left studio badge & hint */}
      <div className="pointer-events-none absolute top-4 left-4 flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 dark:bg-gray-900/85 backdrop-blur-md border border-gray-200 dark:border-gray-700 text-xs font-medium text-gray-800 dark:text-gray-200 shadow-sm">
          <Move3d className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
          <span>Drag to rotate · Scroll to zoom</span>
        </div>
        {isLoadingImage && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 dark:bg-gray-900/85 text-xs text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>Applying tattoo ink...</span>
          </div>
        )}
        {imageError && (
          <div className="max-w-xs px-3 py-1.5 rounded-lg bg-amber-50/95 dark:bg-amber-950/90 border border-amber-300 dark:border-amber-700 text-xs text-amber-800 dark:text-amber-200">
            {imageError}
          </div>
        )}
      </div>

      {/* Bottom floating HUD controls */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-2.5 py-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-md">
        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{autoRotate ? 'Pause' : 'Rotate'}</span>
        </button>
        <div className="w-px h-4 bg-gray-300 dark:bg-gray-700" />
        <button
          type="button"
          onClick={handleResetView}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset View</span>
        </button>
        <div className="w-px h-4 bg-gray-300 dark:bg-gray-700" />
        <button
          type="button"
          onClick={handleSnapshot}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors"
        >
          <Camera className="w-3.5 h-3.5" />
          <span>Snapshot</span>
        </button>
      </div>
    </div>
  );
};

export default PreviewCanvas;
