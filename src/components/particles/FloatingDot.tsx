import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions } from 'react-native';
import { colors } from '../../utils/theme/colors';

const { width, height } = Dimensions.get('window');

export default function FloatingDot() {
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const size = Math.random() * 6 + 4;
  const left = Math.random() * width;
  const top = Math.random() * height;
  const duration = Math.random() * 3000 + 3000;

  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 1,
            duration: duration / 2,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: duration / 2,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(translateY, {
            toValue: -30,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.cyan,
        left,
        top,
        opacity,
        transform: [{ translateY }],
        shadowColor: colors.cyan,
        shadowOpacity: 0.8,
        shadowRadius: 6,
        elevation: 6,
      }}
    />
  );
}
