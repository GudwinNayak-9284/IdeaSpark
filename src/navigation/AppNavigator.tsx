import {  StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import BottomTabs from './BottomTabs';
import ExploreScreen from '../screens/ExploreScreen';
import AddIdeaScreen from '../screens/AddIdeaScreen';
import ProfileScreen from '../screens/ProfileScreen';
import BookmarksScreen from '../screens/BookmarksScreen';

const AppNavigator = () => {
  const Stack=createNativeStackNavigator()
  return (
      <Stack.Navigator
       screenOptions={{
        headerShown: false,
       }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Explore" component={ExploreScreen} />
        <Stack.Screen name="AddIdea" component={AddIdeaScreen} />
        <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="BottomTabs" component={BottomTabs} />
      </Stack.Navigator>
  )
}

export default AppNavigator

const styles = StyleSheet.create({})