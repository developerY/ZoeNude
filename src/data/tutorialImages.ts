import type { TutorialImageKey } from './skincareTutorialData';
import imgExposome from '../assets/images/tutorial_exposome_light_1798584192327.jpg';
import imgHydration from '../assets/images/tutorial_hydration_barrier_1798584193581.jpg';
import imgWorkouts from '../assets/images/tutorial_workouts_longevity_1798584194221.jpg';
import imgNutrition from '../assets/images/tutorial_nutrition_ferments_1798584195310.jpg';
import imgKoreanActives from '../assets/images/tutorial_korean_sunscreen_actives_1798584195661.jpg';
import imgBlueprints from '../assets/images/tutorial_devices_ritual_blueprint_1798584195089.jpg';

export const TUTORIAL_IMAGES: Record<TutorialImageKey, string> = {
  exposome: imgExposome,
  hydration: imgHydration,
  workouts: imgWorkouts,
  nutrition: imgNutrition,
  'korean-actives': imgKoreanActives,
  blueprints: imgBlueprints,
};
