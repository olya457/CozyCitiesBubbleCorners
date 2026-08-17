import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { TabScreenProps } from '../../../navigation/types';
import Screen from '../../../components/Screen';
import PrimaryButton from '../../../components/PrimaryButton';
import BubblePointsBadge from '../../../components/BubblePointsBadge';
import { images } from '../../../assets';
import { POINTS_PER_CORRECT, QUIZ_LENGTH } from '../quiz.data';
import { colors, radius, spacing, type } from '../../../theme';
import { useApp } from '../../../context/AppContext';

const QuizIntroScreen: React.FC<TabScreenProps<'Quiz'>> = ({ navigation }) => {
  const { points } = useApp();
  const { width } = useWindowDimensions();
  const logo = Math.min(width * 0.5, 200);

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.badgeRow}>
          <BubblePointsBadge points={points} />
        </View>

        <Image
          source={images.logoBubble}
          style={[styles.logo, { width: logo, height: logo }]}
          resizeMode="contain"
        />

        <Text style={styles.title}>Cozy Corner Quiz</Text>
        <Text style={styles.subtitle}>
          Test how well you know Britain and Europe’s charming streets, villages, gardens, cafés,
          and travel corners.
        </Text>

        <View style={styles.tiles}>
          <View style={styles.tile}>
            <Text style={styles.tileEmoji}>🌿</Text>
            <Text style={styles.tileTitle}>{QUIZ_LENGTH} questions</Text>
            <Text style={styles.tileSub}>Mixed difficulty</Text>
          </View>
          <View style={styles.tile}>
            <Text style={styles.tileEmoji}>💫</Text>
            <Text style={styles.tileTitle}>Get Points</Text>
            <Text style={styles.tileSub}>{POINTS_PER_CORRECT} per correct answer</Text>
          </View>
        </View>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>Earn Bubble Points for correct answers</Text>
          <Text style={styles.noteSub}>Use points to unlock beautiful wallpapers</Text>
        </View>

        <PrimaryButton
          label="Start Quiz ✨"
          style={styles.startBtn}
          onPress={() => navigation.navigate('QuizPlay')}
        />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: 130 },
  badgeRow: { alignItems: 'flex-end' },
  logo: { alignSelf: 'center' },
  title: { ...type.display, color: colors.primaryDark, textAlign: 'center', marginTop: spacing.sm },
  subtitle: {
    ...type.body,
    color: colors.textBody,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  tiles: { flexDirection: 'row', gap: spacing.md },
  tile: {
    flex: 1,
    backgroundColor: colors.aquaSoft,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
  },
  tileEmoji: { fontSize: 22, marginBottom: 6 },
  tileTitle: { ...type.h3, fontWeight: '800', color: colors.primaryDark },
  tileSub: { ...type.tiny, color: colors.textMuted, marginTop: 2, textAlign: 'center' },
  note: {
    backgroundColor: colors.purpleSoft,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  noteTitle: { ...type.body, fontWeight: '800', color: colors.primaryDark },
  noteSub: { ...type.small, color: colors.textBody, marginTop: 2 },
  startBtn: { marginTop: spacing.sm },
});

export default QuizIntroScreen;
