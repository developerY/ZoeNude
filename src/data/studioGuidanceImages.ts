import type { GuideImageKey } from './studioGuidanceData';
import rednessImg from '../assets/images/studio_redness_calm_1798334385685.jpg';
import hyperpigmentationImg from '../assets/images/studio_hyperpigmentation_veil_1798334387043.jpg';
import deepRadianceImg from '../assets/images/studio_deep_radiance_1798334389218.jpg';
import matureTextureImg from '../assets/images/studio_mature_hydration_1798334387446.jpg';

export const STUDIO_GUIDE_IMAGES: Record<GuideImageKey, string> = {
  redness: rednessImg,
  hyperpigmentation: hyperpigmentationImg,
  deepRadiance: deepRadianceImg,
  matureTexture: matureTextureImg,
};
