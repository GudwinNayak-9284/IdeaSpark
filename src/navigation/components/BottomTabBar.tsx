import React, { useEffect, useState } from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { colors } from '../../utils/theme/colors';


// Icon mapping
const iconMap: Record<string, string> = {
  Home: 'home-outline',
  Add: 'bulb-outline',
  Profile: 'person-outline',
};

// Separate component for animated tab item
function TabItem({ route, label, isFocused, onPress }: any) {
  const scale = useSharedValue(isFocused ? 1.1 : 1);
  const translateY = useSharedValue(isFocused ? -4 : 0);
  const opacity = useSharedValue(isFocused ? 1 : 0.7);

  useEffect(() => {
    scale.value = withSpring(isFocused ? 1.1 : 1, {
      damping: 15,
      stiffness: 200,
    });
    translateY.value = withSpring(isFocused ? -4 : 0, {
      damping: 15,
      stiffness: 200,
    });
    opacity.value = withSpring(isFocused ? 1 : 0.7, {
      damping: 15,
      stiffness: 200,
    });
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
    alignItems: 'center',
    justifyContent: 'center',
  }));

  const iconName = iconMap[route.name] || 'ellipse-outline';

  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.tab}
      activeOpacity={0.8}
    >
      <Animated.View style={animatedStyle}>
        <Ionicons
          name={iconName as any}
          size={24}
          color={isFocused ? '#5B8CFF' : '#8f94a8'}
        />
        <Text
          style={[
            styles.label,
            { color: isFocused ? '#5B8CFF' : '#8f94a8' },
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}



export default function BottomTabBar({ state, descriptors, navigation }: any) {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardWillHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardWillShowListener.remove();
      keyboardWillHideListener.remove();
    };
  }, []);

  // Don't render tab bar when keyboard is visible
  if (isKeyboardVisible) {
    return null;
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {state.routes?.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel ?? options.title ?? route.name;

          const isFocused = state.index === index;

          // Regular tab item
          return (
            <TabItem
              key={index}
              route={route}
              label={label}
              isFocused={isFocused}
              onPress={() => navigation.navigate(route.name)}
            />
          );
        })}
      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 60,
    paddingBottom: 20,
    paddingTop: 10,
    backgroundColor: 'transparent',
  },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    height: 70,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 35,
    justifyContent: 'space-around',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.4,
    shadowRadius: 15,
  },

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
  },

  label: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },


});
