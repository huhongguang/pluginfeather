import { AssetsData, AssetInfo } from '../../shared/types/inspector';

function getImageFormat(src: string): string {
  const ext = src.split('?')[0].split('.').pop()?.toLowerCase() || '';
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'svg', 'ico'].includes(ext)) return ext;
  return 'unknown';
}

function analyzeElementAssets(el: Element): { images: AssetInfo[]; svgs: AssetInfo[]; backgroundImages: AssetInfo[] } {
  const images: AssetInfo[] = [];
  const svgs: AssetInfo[] = [];
  const backgroundImages: AssetInfo[] = [];

  // Images
  const imgs = el.tagName.toLowerCase() === 'img' ? [el as HTMLImageElement] : Array.from(el.querySelectorAll('img'));
  for (const img of imgs) {
    const rect = img.getBoundingClientRect();
    images.push({
      type: 'image',
      src: img.src,
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      alt: img.alt,
      format: getImageFormat(img.src),
    });
  }

  // SVGs
  const svgEls = el.tagName.toLowerCase() === 'svg' ? [el] : Array.from(el.querySelectorAll('svg'));
  for (const svg of svgEls) {
    const rect = svg.getBoundingClientRect();
    svgs.push({
      type: 'svg',
      src: `[inline SVG ${Math.round(rect.width)}x${Math.round(rect.height)}]`,
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    });
  }

  // Background images
  const allEls = [el, ...Array.from(el.querySelectorAll('*'))];
  for (const elem of allEls) {
    const style = window.getComputedStyle(elem);
    const bgImage = style.getPropertyValue('background-image');
    if (bgImage && bgImage !== 'none') {
      const urlMatch = bgImage.match(/url\(["']?([^"')]+)["']?\)/);
      if (urlMatch) {
        backgroundImages.push({
          type: 'background-image',
          src: urlMatch[1],
          format: getImageFormat(urlMatch[1]),
        });
      }
    }
  }

  return { images, svgs, backgroundImages };
}

export function analyzeAssets(el: Element): AssetsData {
  const result = analyzeElementAssets(el);
  return {
    images: result.images,
    svgs: result.svgs,
    backgroundImages: result.backgroundImages,
  };
}
