import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackScreenProps } from '../navigation/types';
import { images } from '../assets';
import { colors, radius, spacing, type } from '../theme';
import PrimaryButton from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';

type Slide = {
  key: string;
  image: ImageSourcePropType;
  title: string;
  body: string;
};

const slides: Slide[] = [
  {
    key: 'find',
    image: images.onboardingCozyCorner,
    title: 'Find Your Cozy Corner',
    body: 'Discover calm streets, charming villages, riverside paths, garden spots, cafés, viewpoints, and scenic places made for slow walks, soft photos, and peaceful travel moments.',
  },
  {
    key: 'map',
    image: images.onboardingMap,
    title: 'Build Your Personal Map',
    body: 'Open cozy location cards, read how to spend time there, save your favorite places, build routes, and add your own special points to the map.',
  },
  {
    key: 'points',
    image: images.onboardingCamera,
    title: 'Collect Bubble Points',
    body: 'Complete daily cozy tasks, read interesting place facts, answer quiz questions, and collect Bubble Points to unlock aesthetic phone wallpapers.',
  },
];

const OnboardingScreen: React.FC<RootStackScreenProps<'Onboarding'>> = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const { finishOnboarding } = useApp();
  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);

  const finish = () => {
    finishOnboarding();
    navigation.replace('Main');
  };

  const next = () => {
    if (index < slides.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    } else {
      finish();
    }
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(i);
  };

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.skipRow}>
          <Pressable onPress={finish} style={styles.skip} hitSlop={10}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>

        <FlatList
          ref={listRef}
          data={slides}
          keyExtractor={s => s.key}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScroll}
          renderItem={({ item }) => (
            <View style={[styles.page, { width }]}>
              <View style={styles.imageWrap}>
                <Image source={item.image} style={styles.image} resizeMode="cover" />
              </View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.body}</Text>
            </View>
          )}
        />

        <View style={styles.footer}>
          <View style={styles.dots}>
            {slides.map((s, i) => (
              <View key={s.key} style={[styles.dot, i === index && styles.dotActive]} />
            ))}
          </View>
          <PrimaryButton
            label={index === slides.length - 1 ? 'Start' : 'Next'}
            onPress={next}
            style={styles.nextBtn}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.screenBg },
  safe: { flex: 1 },
  skipRow: { alignItems: 'flex-end', paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  skip: {
    backgroundColor: colors.aquaLight,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: radius.pill,
  },
  skipText: { ...type.small, fontWeight: '700', color: colors.primaryDark },
  page: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  imageWrap: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    aspectRatio: 1,
    backgroundColor: colors.aquaSoft,
    marginBottom: spacing.xxl,
  },
  image: { width: '100%', height: '100%' },
  title: { ...type.display, color: colors.primaryDark, marginBottom: spacing.md },
  body: { ...type.body, color: colors.textBody },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    paddingTop: spacing.sm,
  },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(21,99,109,0.35)',
  },
  dotActive: { width: 22, backgroundColor: colors.primary },
  nextBtn: { minWidth: 120 },
});

export default OnboardingScreen;
