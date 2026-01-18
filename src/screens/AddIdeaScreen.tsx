import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/theme/ThemeContext';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';

const AddIdeaScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const [startupName, setStartupName] = useState('');
  const [tagline, setTagline] = useState('');
  const [pitch, setPitch] = useState('');

  const handleGenerateFeedback = () => {
    console.log('Generate AI Feedback', { startupName, tagline, pitch });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Submit Your Idea 🚀</Text>
          <View style={styles.closeButton} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {/* Info Card */}
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>Pitch it like a Pro</Text>
              <Text style={styles.infoDescription}>
                Share your brilliant startup concept. Our AI will analyze it and give you instant feedback on viability.
              </Text>
            </View>

            {/* Startup Name Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Startup Name</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Uber for Dog Walking"
                  placeholderTextColor="#6B7280"
                  value={startupName}
                  onChangeText={setStartupName}
                />
                <Ionicons name="rocket-outline" size={20} color="#8f94a8" />
              </View>
            </View>

            {/* Catchy Tagline Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Catchy Tagline</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="The future of breakfast on the blockchain"
                  placeholderTextColor="#6B7280"
                  value={tagline}
                  onChangeText={setTagline}
                />
                <Ionicons name="bulb-outline" size={20} color="#8f94a8" />
              </View>
            </View>

            {/* The Pitch Textarea */}
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>The Pitch</Text>
                <Text style={styles.charCounter}>{pitch.length}/500</Text>
              </View>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Tell us the problem you're solving. Be specific about who your customer is and why they need this solution now..."
                placeholderTextColor="#6B7280"
                value={pitch}
                onChangeText={(text) => setPitch(text.slice(0, 500))}
                multiline
                numberOfLines={8}
                textAlignVertical="top"
              />
            </View>

            {/* Generate AI Feedback Button */}
            <TouchableOpacity
              style={styles.generateButton}
              onPress={handleGenerateFeedback}
              activeOpacity={0.8}
            >
              <Text style={styles.generateButtonText}>✨ Generate AI Feedback</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

export default AddIdeaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  infoCard: {
    backgroundColor: '#1e3a5f',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  infoDescription: {
    fontSize: 14,
    color: '#c4c8d6',
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  charCounter: {
    fontSize: 12,
    color: '#8f94a8',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a2332',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#fff',
  },
  textArea: {
    backgroundColor: '#1a2332',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    height: 180,
    fontSize: 15,
    color: '#fff',
  },
  generateButton: {
    backgroundColor: '#5B8CFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  generateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});