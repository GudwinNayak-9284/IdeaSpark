import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FloatingParticles from '../components/particles/FloatingParticles';
import { colors } from '../utils/theme/colors';
import { useNavigation } from '@react-navigation/native';
import Route from '../navigation/Route';


export default function SplashScreen() {
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const progress = useRef(new Animated.Value(0)).current;
  const navigation=useNavigation<any>()
  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(progress, {
        toValue: 1,
        duration: 2500,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.navigate(Route.BOTTOM_TABS)
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient
      colors={[colors.bgStart, colors.bgEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <FloatingParticles/>

      {/* Center content */}
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.iconBox,
            { transform: [{ scale }], opacity },
          ]}
        >
          <Text style={styles.icon}>💡</Text>
        </Animated.View>

        <Animated.Text style={[styles.title, { opacity }]}>
          IdeaSpark
        </Animated.Text>

        <Animated.Text style={[styles.tagline, { opacity }]}>
          RATE. VOTE. DISCOVER IDEAS.
        </Animated.Text>
      </View>

      {/* Bottom loader */}
      <View style={styles.bottom}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              { width: progressWidth },
            ]}
          />
        </View>
        <Text style={styles.powered}>✨ POWERED BY AI INTELLIGENCE</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 22,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: colors.purple,
    shadowOpacity: 0.9,
    shadowRadius: 20,
    elevation: 10,
  },
  icon: {
    fontSize: 38,
  },
  title: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '700',
  },
  tagline: {
    marginTop: 8,
    color: colors.white,
    opacity: 0.6,
    letterSpacing: 2,
    fontSize: 12,
  },
  bottom: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  progressBar: {
    width: '70%',
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.purple,
  },
  powered: {
    marginTop: 10,
    color: colors.white,
    opacity: 0.5,
    fontSize: 12,
    letterSpacing: 1,
  },
});
