import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ScreenType =
  | 'documentVerification'
  | 'smartSelfieEnrollment'
  | 'smartSelfieAuthentication'
  | 'defaultFlow';

interface Props {
  onNavigate: (screen: ScreenType) => void;
}

interface CardProps {
  title: string;
  description: string;
  onPress: () => void;
}

function Card({ title, description, onPress }: CardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </Pressable>
  );
}

export default function HomeScreen({ onNavigate }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top, height: 56 + insets.top },
        ]}
      >
        <Text style={styles.headerTitle}>Smile ID Demos</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card
          title="Document Verification"
          description="Verify identity documents like ID cards, passports, and driver's licenses"
          onPress={() => onNavigate('documentVerification')}
        />
        <Card
          title="Smart Selfie Enrollment"
          description="Enroll a new user with facial biometrics"
          onPress={() => onNavigate('smartSelfieEnrollment')}
        />
        <Card
          title="Smart Selfie Authentication"
          description="Authenticate an existing user with facial recognition"
          onPress={() => onNavigate('smartSelfieAuthentication')}
        />
        <Card
          title="Default Flow"
          description="Test the default native view component"
          onPress={() => onNavigate('defaultFlow')}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 20,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});