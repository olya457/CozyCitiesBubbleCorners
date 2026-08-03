import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { RootStackScreenProps } from '../navigation/types';
import GradientBackground from '../components/GradientBackground';
import { images } from '../assets';
import { colors, type } from '../theme';
import { useApp } from '../context/AppContext';

const SPLASH_MS = 4000;

const SplashScreen: React.FC<RootStackScreenProps<'Splash'>> = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const { hydrated, onboardingDone } = useApp();
  const float = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;

  // Gentle up/down floating loop + soft fade-in.
  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 700,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [float, fade]);

  // Leave the splash after the timeout (once persisted state is ready).
  useEffect(() => {
    if (!hydrated) return;
    const timer = setTimeout(() => {
      navigation.replace(onboardingDone ? 'Main' : 'Onboarding');
    }, SPLASH_MS);
    return () => clearTimeout(timer);
  }, [hydrated, onboardingDone, navigation]);

  const translateY = float.interpolate({ inputRange: [0, 1], outputRange: [14, -14] });
  const logoSize = Math.min(width * 0.62, 260);

  return (
    <GradientBackground>
      <View style={styles.center}>
        <Animated.View style={{ opacity: fade, transform: [{ translateY }] }}>
          <Image
            source={images.logoSplash}
            style={{ width: logoSize, height: logoSize }}
            resizeMode="contain"
          />
        </Animated.View>
        <Animated.View style={{ opacity: fade }}>
          <Text style={styles.title}>Cozy Corners</Text>
          <Text style={styles.subtitle}>Bubble Corners</Text>
        </Animated.View>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 18 },
  title: {
    ...type.display,
    color: colors.white,
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    ...type.body,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    letterSpacing: 3,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
});

export default SplashScreen;
