import { ImageSourcePropType } from 'react-native';

/**
 * Static registry of every bundled image. Metro requires literal paths, so all
 * images are declared here once and referenced by key throughout the app.
 */
export const images = {
  logoSplash: require('./logo-splash.png'),
  logoBubble: require('./logo-bubble.png'),

  onboardingCozyCorner: require('./onboarding-cozy-corner.png'),
  onboardingMap: require('./onboarding-map.png'),
  onboardingCamera: require('./onboarding-camera.png'),
} as const;

/** Location photos, keyed by location id. */
export const locationImages: Record<string, ImageSourcePropType> = {
  bibury: require('./bibury.png'),
  rye: require('./rye.png'),
  colmar: require('./colmar.png'),
  bruges: require('./bruges.png'),
  hallstatt: require('./hallstatt.png'),
  'castle-combe': require('./castle-combe.png'),
  dinan: require('./dinan.png'),
  portree: require('./portree.png'),
  giethoorn: require('./giethoorn.png'),
  'cesky-krumlov': require('./cesky-krumlov.png'),
  'bourton-on-the-water': require('./bourton-on-the-water.png'),
  eze: require('./eze.png'),
  lavenham: require('./lavenham.png'),
  annecy: require('./annecy.png'),
  monschau: require('./monschau.png'),
  sighisoara: require('./sighisoara.png'),
  manarola: require('./manarola.png'),
  reine: require('./reine.png'),
  piran: require('./piran.png'),
  'gdansk-old-town': require('./gdansk-old-town.png'),
  obidos: require('./obidos.png'),
};

/** Wallpaper images, keyed by wallpaper id. */
export const wallpaperImages: Record<string, ImageSourcePropType> = {
  'wallpaper-1': require('./wallpaper-1.png'),
  'wallpaper-2': require('./wallpaper-2.png'),
  'wallpaper-3': require('./wallpaper-3.png'),
  'wallpaper-4': require('./wallpaper-4.png'),
  'wallpaper-5': require('./wallpaper-5.png'),
  'wallpaper-6': require('./wallpaper-6.png'),
  'wallpaper-7': require('./wallpaper-7.png'),
};
