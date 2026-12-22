import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Upload, RotateCcw, FlipHorizontal2, Calendar, Check } from 'lucide-react';
import {
  BlendMode,
  PLACEMENTS,
  PlacementId,
  PreviewDesignOption,
  SKIN_TONES,
  TattooTransform,
} from '../../constants/preview3d';
import Button from '../ui/button';

interface PreviewControlsProps {
  designs: PreviewDesignOption[];
  selectedDesignId: string;
  onSelectDesign: (design: PreviewDesignOption) => void;
  onUploadDesign: (file: File) => void;
  placementId: PlacementId;
  onPlacementChange: (id: PlacementId) => void;
  skinToneId: string;
  onSkinToneChange: (id: string) => void;
  transform: TattooTransform;
  onTransformChange: (patch: Partial<TattooTransform>) => void;
  onResetTransform: () => void;
}

interface SliderRowProps {
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

const SliderRow: React.FC<SliderRowProps> = ({
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  onChange,
}) => (
  <div>
    <div className="flex items-center justify-between text-xs mb-1">
      <span className="font-medium text-gray-700 dark:text-gray-300">{label}</span>
      <span className="text-gray-500 dark:text-gray-400 tabular-nums">{valueLabel}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-gray-200 dark:bg-gray-700 accent-red-600"
    />
  </div>
);

const PreviewControls: React.FC<PreviewControlsProps> = ({
  designs,
  selectedDesignId,
  onSelectDesign,
  onUploadDesign,
  placementId,
  onPlacementChange,
  skinToneId,
  onSkinToneChange,
  transform,
  onTransformChange,
  onResetTransform,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadDesign(file);
      e.target.value = '';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-lg p-5 space-y-5 lg:max-h-[640px] lg:overflow-y-auto">
      {/* Placement Selector */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
          Body Placement
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {PLACEMENTS.map((p) => {
            const active = p.id === placementId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onPlacementChange(p.id)}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-red-600 text-white border-red-600 shadow-sm'
                    : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-red-400'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Skin Tone Selector */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
          Skin Tone
        </h2>
        <div className="flex items-center justify-between gap-2">
          {SKIN_TONES.map((tone) => {
            const active = tone.id === skinToneId;
            return (
              <button
                key={tone.id}
                type="button"
                onClick={() => onSkinToneChange(tone.id)}
                title={tone.label}
                aria-label={`Skin tone ${tone.label}`}
                style={{ backgroundColor: tone.hex }}
                className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-transform ${
                  active
                    ? 'border-red-600 scale-110 shadow-md'
                    : 'border-gray-300 dark:border-gray-600 hover:scale-105'
                }`}
              >
                {active && <Check className="w-4 h-4 text-white drop-shadow" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Design Picker + Custom Upload */}
      <section>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Tattoo Design
          </h2>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Own</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto pr-1">
          {designs.map((design) => {
            const active = design.id === selectedDesignId;
            return (
              <button
                key={design.id}
                type="button"
                onClick={() => onSelectDesign(design)}
                title={design.title}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  active
                    ? 'border-red-600 ring-2 ring-red-500/30'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-400'
                }`}
              >
                <img
                  src={design.imageUrl}
                  alt={design.title}
                  className="w-full h-full object-cover"
                />
                {design.isCustom && (
                  <span className="absolute bottom-0 inset-x-0 bg-black/70 text-white text-[10px] py-0.5 text-center">
                    Custom
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Transform Sliders */}
      <section className="space-y-3 pt-1 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between pt-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Adjust Placement
          </h2>
          <button
            type="button"
            onClick={onResetTransform}
            className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>

        <SliderRow
          label="Size"
          valueLabel={`${Math.round(transform.scale * 100)}%`}
          min={0.25}
          max={1.15}
          step={0.01}
          value={transform.scale}
          onChange={(scale) => onTransformChange({ scale })}
        />
        <SliderRow
          label="Wrap Around"
          valueLabel={`${Math.round(transform.offsetX * 360)}°`}
          min={-0.5}
          max={0.5}
          step={0.01}
          value={transform.offsetX}
          onChange={(offsetX) => onTransformChange({ offsetX })}
        />
        <SliderRow
          label="Vertical Position"
          valueLabel={`${Math.round(transform.offsetY * 100)}%`}
          min={-0.32}
          max={0.32}
          step={0.01}
          value={transform.offsetY}
          onChange={(offsetY) => onTransformChange({ offsetY })}
        />
        <SliderRow
          label="Rotation"
          valueLabel={`${Math.round(transform.rotation)}°`}
          min={-180}
          max={180}
          step={1}
          value={transform.rotation}
          onChange={(rotation) => onTransformChange({ rotation })}
        />
        <SliderRow
          label="Ink Opacity"
          valueLabel={`${Math.round(transform.opacity * 100)}%`}
          min={0.35}
          max={1}
          step={0.01}
          value={transform.opacity}
          onChange={(opacity) => onTransformChange({ opacity })}
        />

        {/* Blend mode & Flip toggles */}
        <div className="flex items-center gap-2 pt-1">
          {(['ink', 'color'] as BlendMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onTransformChange({ blendMode: mode })}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                transform.blendMode === mode
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
              }`}
            >
              {mode === 'ink' ? 'Ink Blend' : 'Full Color'}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onTransformChange({ flipX: !transform.flipX })}
            title="Mirror design horizontally"
            className={`px-3 py-1.5 rounded-lg border transition-colors inline-flex items-center gap-1 text-xs font-semibold ${
              transform.flipX
                ? 'bg-red-600 text-white border-red-600'
                : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
            }`}
          >
            <FlipHorizontal2 className="w-3.5 h-3.5" />
            Flip
          </button>
        </div>
      </section>

      <Link to="/booking" className="block pt-1">
        <Button
          variant="primary"
          size="lg"
          className="w-full bg-red-600 hover:bg-red-700 text-white"
          leftIcon={<Calendar className="w-4 h-4" />}
        >
          Book This Design
        </Button>
      </Link>
    </div>
  );
};

export default PreviewControls;
