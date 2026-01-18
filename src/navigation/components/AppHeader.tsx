import Ionicons from '@react-native-vector-icons/ionicons';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  isDark: boolean;
  onToggleTheme: () => void;
  onPressNotification?: () => void;
};

export default function AppHeader({
  isDark,
  onToggleTheme,
  onPressNotification,
}: Props) {
  return (
    <View style={styles.container}>
      {/* LEFT: LOGO / TITLE */}
      <Text style={styles.logo}>IdeaSpark</Text>

      {/* RIGHT ACTIONS */}
      <View style={styles.actions}>
        {/* Notification */}
        <TouchableOpacity
          style={styles.iconWrapper}
          onPress={onPressNotification}
          activeOpacity={0.8}
        >
          <Ionicons
            name="notifications-outline"
            size={22}
            color="#fff"
          />
          <View style={styles.notificationDot} />
        </TouchableOpacity>

        {/* Theme Toggle */}
        <TouchableOpacity
          style={[styles.iconWrapper, styles.themeButton]}
          onPress={onToggleTheme}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isDark ? 'moon' : 'sunny-outline'}
            size={20}
            color={isDark ? '#4F7CFF' : '#FFD54F'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0B1020', // dark background
  },

  logo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1A2040',
    justifyContent: 'center',
    alignItems: 'center',
  },

  themeButton: {
    backgroundColor: '#101633',
    borderWidth: 1,
    borderColor: '#243066',
  },

  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4D4F',
  },
});
