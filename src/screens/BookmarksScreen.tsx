import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useTheme } from '../utils/theme/ThemeContext';

const BookmarksScreen = () => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.text, { color: theme.colors.textPrimary }]}>BookmarksScreen</Text>
    </View>
  )
}

export default BookmarksScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
  },
})