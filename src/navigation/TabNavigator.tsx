import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TabParamList } from './types';
import Icon, { IconName } from '../components/Icon';
import { colors } from '../theme';

import DiscoverScreen from '../screens/discover/DiscoverScreen';
import MapScreen from '../screens/map/MapScreen';
import FactsScreen from '../screens/facts/FactsScreen';
import QuizIntroScreen from '../screens/quiz/QuizIntroScreen';
import WallpapersScreen from '../screens/wallpapers/WallpapersScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const iconFor: Record<keyof TabParamList, IconName> = {
  Discover: 'pin',
  Map: 'map',
  Facts: 'bulb',
  Quiz: 'grid',
  Wallpapers: 'palette',
};

const TabNavigator: React.FC = () => {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, Platform.OS === 'android' ? 10 : 6);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.orange,
        tabBarInactiveTintColor: 'rgba(14,73,82,0.55)',
        tabBarStyle: {
          backgroundColor: colors.screenBg,
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: 'rgba(14,73,82,0.12)',
          height: 58 + bottomPad,
          paddingBottom: bottomPad,
          paddingTop: 8,
          elevation: 12,
          shadowColor: colors.shadow,
          shadowOpacity: 0.12,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: -2 },
        },
        tabBarIcon: ({ color, focused }) => (
          <Icon name={iconFor[route.name]} size={26} color={color} strokeWidth={focused ? 2.4 : 2} />
        ),
      })}
    >
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Facts" component={FactsScreen} />
      <Tab.Screen name="Quiz" component={QuizIntroScreen} />
      <Tab.Screen name="Wallpapers" component={WallpapersScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
