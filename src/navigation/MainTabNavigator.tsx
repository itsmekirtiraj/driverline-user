import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import BookingsScreen from '../screens/BookingsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// Simple Icon component since we might not have vector icons installed yet
const SimpleIcon = ({
  name,
  color,
  focused,
}: {
  name: string;
  color: string;
  focused: boolean;
}) => {
  const iconMap: Record<string, string> = {
    Home: '🏠',
    Bookings: '📅',
    Profile: '👤',
  };
  return (
    <Text style={{ fontSize: 24, color: color, opacity: focused ? 1 : 0.7 }}>
      {iconMap[name] || '?'}
    </Text>
  );
};

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookingIcon, HomeIcon, ProfileIcon } from '../components/icons';

const MainTabNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#137fec',
        tabBarInactiveTintColor: '#617589',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#f3f4f6',
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <HomeIcon color={color} height={24} width={24} />
          ),
        }}
      />
      <Tab.Screen
        name="Bookings"
        component={BookingsScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <BookingIcon color={color} height={24} width={24} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <ProfileIcon color={color} height={24} width={24} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
