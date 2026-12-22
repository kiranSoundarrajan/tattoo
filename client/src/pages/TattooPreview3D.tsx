import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Box, ArrowRight, Sparkles } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchGallery } from '../store/slices/gallerySlice';
import { resolveMediaUrl } from '../utils/media';
import { loadTattooImage } from '../utils/tattooCanvas';
import {
  DEFAULT_TATTOO_TRANSFORM,
  FALLBACK_DESIGNS,
  PLACEMENT_MAP,
  PlacementId,
  PreviewDesignOption,
  SKIN_TONE_MAP,
  SKIN_TONES,
  TattooTransform,
} from '../constants/preview3d';
import PreviewCanvas from '../components/preview3d/PreviewCanvas';
import PreviewControls from '../components/preview3d/PreviewControls';

const TattooPreview3D: React.FC = () => {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const galleryItems = useAppSelector((state) => state.gallery.items);

  const [customDesigns, setCustomDesigns] = useState<PreviewDesignOption[]>([]);
  const [selectedDesignId, setSelectedDesignId] = useState<string>('');
  const [placementId, setPlacementId] = useState<PlacementId>('forearm');
  const [skinToneId, setSkinToneId] = useState<string>(SKIN_TONES[2].id);
  const [transform, setTransform] = useState<TattooTransform>(DEFAULT_TATTOO_TRANSFORM);
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [isLoadingImage, setIsLoadingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);

  const createdObjectUrlsRef = useRef<string[]>([]);

  // Fetch live gallery items once if not already loaded
  useEffect(() => {
    if (galleryItems.length === 0) {
      dispatch(fetchGallery());
    }
  }, [dispatch, galleryItems.length]);

  // Revoke any uploaded blob URLs on unmount
  useEffect(() => {
    const urls = createdObjectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  // Merge custom uploads + live gallery images (fallback to local studio artwork)
  const designs = useMemo<PreviewDesignOption[]>(() => {
    const liveImages = galleryItems
      .filter((item) => item.type !== 'video' && Boolean(item.imageUrl))
      .map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        imageUrl: resolveMediaUrl(item.imageUrl),
      }));

    return [...customDesigns, ...(liveImages.length > 0 ? liveImages : FALLBACK_DESIGNS)];
  }, [customDesigns, galleryItems]);

  // O(1) design lookup map
  const designMap = useMemo(
    () => new Map(designs.map((d) => [d.id, d])),
    [designs]
  );

  // Respect ?design=<id> query parameter from Gallery Detail page
  const requestedDesignId = searchParams.get('design');
  useEffect(() => {
    if (designs.length === 0) return;
    if (requestedDesignId && designMap.has(requestedDesignId)) {
      setSelectedDesignId(requestedDesignId);
      return;
    }
    if (!selectedDesignId || !designMap.has(selectedDesignId)) {
      setSelectedDesignId(designs[0].id);
    }
  }, [designs, designMap, requestedDesignId, selectedDesignId]);

  const activeDesign = designMap.get(selectedDesignId) || designs[0];
  const placement = PLACEMENT_MAP.get(placementId) || Array.from(PLACEMENT_MAP.values())[0];
  const skinTone = SKIN_TONE_MAP.get(skinToneId) || SKIN_TONES[2];

  // Load selected tattoo image into HTMLImageElement for canvas compositing
  useEffect(() => {
    if (!activeDesign?.imageUrl) return;
    let cancelled = false;
    setIsLoadingImage(true);
    setImageError(null);

    loadTattooImage(activeDesign.imageUrl)
      .then((img) => {
        if (!cancelled) {
          setLoadedImage(img);
          setIsLoadingImage(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedImage(null);
          setIsLoadingImage(false);
          setImageError(
            'This image host blocked 3D preview loading. Try uploading the image directly or pick another gallery design.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeDesign?.imageUrl]);

  const handleTransformChange = useCallback((patch: Partial<TattooTransform>) => {
    setTransform((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetTransform = useCallback(() => {
    setTransform(DEFAULT_TATTOO_TRANSFORM);
  }, []);

  const handleUploadDesign = useCallback((file: File) => {
    const objectUrl = URL.createObjectURL(file);
    createdObjectUrlsRef.current.push(objectUrl);
    const custom: PreviewDesignOption = {
      id: `custom-${Date.now()}`,
      title: file.name.replace(/\.[^.]+$/, ''),
      category: 'Custom',
      imageUrl: objectUrl,
      isCustom: true,
    };
    setCustomDesigns((prev) => [custom, ...prev]);
    setSelectedDesignId(custom.id);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-black py-10">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-semibold mb-3">
              <Box className="w-3.5 h-3.5" />
              Interactive 3D Sleeve Studio
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Preview Your Tattoo in 3D
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-2xl text-sm sm:text-base">
              Pick a design from our studio gallery or upload your own artwork, match your skin tone, wrap it around a 3D forearm, upper arm, or wrist, and save a snapshot for your consultation.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 dark:text-red-400 hover:underline whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            Browse Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
          <div className="space-y-3">
            <PreviewCanvas
              placement={placement}
              skinTone={skinTone}
              tattooImage={loadedImage}
              transform={transform}
              isLoadingImage={isLoadingImage}
              imageError={imageError}
            />
            {activeDesign && (
              <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm">
                <div className="min-w-0">
                  <span className="font-semibold text-gray-900 dark:text-white truncate block">
                    {activeDesign.title}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {activeDesign.category} · {placement.label} · {skinTone.label} skin
                  </span>
                </div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 hidden sm:inline">
                  Tip: Use Ink Blend for realistic skin shading
                </span>
              </div>
            )}
          </div>

          <PreviewControls
            designs={designs}
            selectedDesignId={selectedDesignId}
            onSelectDesign={(design) => setSelectedDesignId(design.id)}
            onUploadDesign={handleUploadDesign}
            placementId={placementId}
            onPlacementChange={setPlacementId}
            skinToneId={skinToneId}
            onSkinToneChange={setSkinToneId}
            transform={transform}
            onTransformChange={handleTransformChange}
            onResetTransform={handleResetTransform}
          />
        </div>
      </div>
    </div>
  );
};

export default TattooPreview3D;
