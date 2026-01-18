import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppHeader from '../navigation/components/AppHeader'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/theme/ThemeContext';
import ExpandableCard from '../navigation/components/Card';

const HomeScreen = () => {
  const { isDark, toggleTheme, theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <SafeAreaView style={styles.safeArea}>
        <AppHeader
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onPressNotification={() => console.log('Notifications')}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <ExpandableCard
            title="AI for Dog Walkers"
            subtitle="Smart • Health"
            description="Smart matching algorithm for pet owners and walkers based on route preference, dog temperament, and real-time availability."
            image="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800"
            badge="SEED STAGE"
            likes={690}
            timeAgo="2h ago"
          /><ExpandableCard
            title="AI for Dog Walkers"
            subtitle="Smart • Health"
            description="Smart matching algorithm for pet owners and walkers based on route preference, dog temperament, and real-time availability."
            image="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800"
            badge="SEED STAGE"
            likes={690}
            timeAgo="2h ago"
          /><ExpandableCard
            title="AI for Dog Walkers"
            subtitle="Smart • Health"
            description="Smart matching algorithm for pet owners and walkers based on route preference, dog temperament, and real-time availability."
            image="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800"
            badge="SEED STAGE"
            likes={690}
            timeAgo="2h ago"
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 4,
    paddingBottom: 110,
  },
})