import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from "react-native-reanimated";

interface CardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge?: string;
  likes?: number;
  timeAgo?: string;
}

const Card = ({ title, subtitle, description, image, badge = "SEED STAGE", likes = 690, timeAgo = "2h ago" }: CardProps) => {
  const [expanded, setExpanded] = useState(false);
  const animation = useSharedValue(0);

  const toggleExpand = () => {
    setExpanded(!expanded);
    animation.value = withTiming(expanded ? 0 : 1, { duration: 300 });
  };

  // Animated height for the image section
  const animatedImageStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(animation.value, [0, 1], [0, 200]),
      opacity: animation.value,
    };
  });

  // Arrow rotation animation
  const arrowStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${interpolate(animation.value, [0, 1], [0, 90])}deg`,
        },
      ],
    };
  });

  return (
    <View style={styles.card}>
      {/* EXPANDED: Image with gradient overlay and badge */}
      <Animated.View style={[styles.animatedImageContainer, animatedImageStyle]}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.image} />

          {/* Gradient overlay */}
          <View style={styles.gradientOverlay}>
            {/* Badge */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          </View>
        </View>
      </Animated.View>

      {/* ALWAYS VISIBLE: Content Section */}
      <View style={styles.content}>
        {/* Title and Arrow */}
        <TouchableOpacity style={styles.titleRow} onPress={toggleExpand} activeOpacity={0.7}>
          <Text style={styles.title}>{title}</Text>
          <Animated.Text style={[styles.arrow, arrowStyle]}>›</Animated.Text>
        </TouchableOpacity>

        {/* Subtitle */}
        <Text style={styles.subtitle}>{subtitle}</Text>

        {/* Description */}
        <Text style={styles.description}>{description}</Text>

        {/* Metadata Row */}
        <View style={styles.metadataRow}>
          <View style={styles.metadataItem}>
            <Text style={styles.heartIcon}>♥</Text>
            <Text style={styles.metadataText}>{likes}</Text>
          </View>
          <Text style={styles.metadataText}>{timeAgo}</Text>
        </View>

        {/* View Pitch Deck Button */}
        <TouchableOpacity style={styles.pitchBtn}>
          <Text style={styles.pitchText}>View Pitch Deck →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#2a3147",
    borderRadius: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: "hidden",
  },
  animatedImageContainer: {
    overflow: "hidden",
  },
  imageContainer: {
    width: "100%",
    height: 200,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  gradientOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  badge: {
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  content: {
    padding: 16,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
    flex: 1,
  },
  arrow: {
    fontSize: 28,
    color: "#8f94a8",
    fontWeight: "300",
  },
  subtitle: {
    fontSize: 13,
    color: "#8f94a8",
    marginBottom: 8,
  },
  description: {
    color: "#c4c8d6",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  metadataRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 12,
  },
  metadataItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  heartIcon: {
    color: "#8f94a8",
    fontSize: 14,
  },
  metadataText: {
    color: "#8f94a8",
    fontSize: 12,
  },
  pitchBtn: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  pitchText: {
    fontWeight: "600",
    color: "#1b1e2e",
    fontSize: 14,
  },
});
