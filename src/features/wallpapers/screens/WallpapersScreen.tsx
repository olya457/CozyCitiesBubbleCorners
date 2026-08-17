import React, { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { TabScreenProps } from '../../../navigation/types';
import Screen from '../../../components/Screen';
import Chip from '../../../components/Chip';
import Icon from '../../../components/Icon';
import BubblePointsBadge, { BubbleMark } from '../../../components/BubblePointsBadge';
import Toast, { ToastState } from '../../../components/Toast';
import { wallpapers } from '../wallpapers.data';
import { wallpaperImages } from '../../../assets';
import { colors, radius, spacing, type } from '../../../theme';
import { useApp } from '../../../context/AppContext';

type Filter = 'All' | 'Unlocked' | 'Locked';

const WallpapersScreen: React.FC<TabScreenProps<'Wallpapers'>> = () => {
  const { points, unlockedWallpapers, unlockWallpaper } = useApp();
  const [filter, setFilter] = useState<Filter>('All');
  const [toast, setToast] = useState<ToastState>(null);

  const unlockedCount = unlockedWallpapers.length;

  const data = useMemo(() => {
    if (filter === 'Unlocked') return wallpapers.filter(w => unlockedWallpapers.includes(w.id));
    if (filter === 'Locked') return wallpapers.filter(w => !unlockedWallpapers.includes(w.id));
    return wallpapers;
  }, [filter, unlockedWallpapers]);

  const onUnlock = (id: string, cost: number) => {
    if (points < cost) {
      setToast({ message: 'You need more Bubble Points to unlock this wallpaper', kind: 'error' });
      return;
    }
    if (unlockWallpaper(id, cost)) {
      setToast({ message: 'Wallpaper unlocked — enjoy your cozy corner!', kind: 'success' });
    }
  };

  const onDownload = () => {
    setToast({ message: 'Your cozy wallpaper is ready', kind: 'success' });
  };

  return (
    <Screen>
      <Toast toast={toast} topOffset={8} onHide={() => setToast(null)} />

      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.eyebrow}>YOUR COLLECTION</Text>
            <Text style={styles.title}>Wallpapers</Text>
          </View>
          <BubblePointsBadge points={points} />
        </View>

        <View style={styles.banner}>
          <BubbleMark size={18} />
          <Text style={styles.bannerText}>
            {points} Bubble Points available — get more by taking quizzes and completing daily tasks
          </Text>
        </View>

        <View style={styles.filters}>
          <Chip label="All" active={filter === 'All'} onPress={() => setFilter('All')} />
          <Chip label="✓ Unlocked" active={filter === 'Unlocked'} onPress={() => setFilter('Unlocked')} />
          <Chip label="🔒 Locked" active={filter === 'Locked'} onPress={() => setFilter('Locked')} />
        </View>

        <View style={styles.countRow}>
          <Text style={styles.countText}>
            {unlockedCount} of {wallpapers.length} unlocked
          </Text>
          <View style={styles.progressDots}>
            {wallpapers.map((w, i) => (
              <View
                key={w.id}
                style={[styles.progressDot, i < unlockedCount && styles.progressDotFilled]}
              />
            ))}
          </View>
        </View>
      </View>

      <FlatList
        data={data}
        keyExtractor={w => w.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const unlocked = unlockedWallpapers.includes(item.id);
          return (
            <View style={styles.card}>
              <View style={styles.imageWrap}>
                <Image source={wallpaperImages[item.id]} style={styles.image} resizeMode="cover" />
                {unlocked ? (
                  <View style={styles.unlockedBadge}>
                    <Icon name="check" size={12} color={colors.white} />
                    <Text style={styles.unlockedText}>Unlocked</Text>
                  </View>
                ) : (
                  <View style={styles.lockBadge}>
                    <Icon name="lock" size={12} color={colors.white} />
                  </View>
                )}
              </View>
              <Text style={styles.wpTitle} numberOfLines={1}>
                {item.title}
              </Text>
              {unlocked ? (
                <Pressable style={styles.downloadBtn} onPress={onDownload}>
                  <Icon name="download" size={15} color={colors.white} />
                  <Text style={styles.downloadText}>Download</Text>
                </Pressable>
              ) : (
                <Pressable style={styles.costBtn} onPress={() => onUnlock(item.id, item.cost)}>
                  <BubbleMark size={15} />
                  <Text style={styles.costText}>{item.cost} pts</Text>
                </Pressable>
              )}
            </View>
          );
        }}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  eyebrow: { ...type.tiny, fontWeight: '800', letterSpacing: 2, color: colors.teal },
  title: { ...type.h1, color: colors.primaryDark },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.purpleSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  bannerText: { ...type.small, color: colors.primaryDark, flex: 1, fontWeight: '600' },
  filters: { flexDirection: 'row', marginBottom: spacing.md },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  countText: { ...type.small, fontWeight: '700', color: colors.primaryDark },
  progressDots: { flexDirection: 'row', gap: 5 },
  progressDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.aquaSoft },
  progressDotFilled: { backgroundColor: colors.teal },
  list: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: 130 },
  column: { gap: spacing.md },
  card: { flex: 1, marginBottom: spacing.lg },
  imageWrap: {
    aspectRatio: 0.62,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.aquaSoft,
  },
  image: { width: '100%', height: '100%' },
  unlockedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.success,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  unlockedText: { ...type.tiny, fontWeight: '800', color: colors.white },
  lockBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wpTitle: { ...type.small, fontWeight: '700', color: colors.primaryDark, marginTop: spacing.sm, marginBottom: 6 },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.pink,
    paddingVertical: 11,
    borderRadius: radius.pill,
  },
  downloadText: { ...type.small, fontWeight: '800', color: colors.white },
  costBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.teal,
    paddingVertical: 11,
    borderRadius: radius.pill,
  },
  costText: { ...type.small, fontWeight: '800', color: colors.white },
});

export default WallpapersScreen;
