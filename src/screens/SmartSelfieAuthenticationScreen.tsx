import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SmartSelfieAuthenticationView } from 'react-native-smileid-wrapper';

interface Props {
  onBack: () => void;
  userId?: string; // Required for authentication - the enrolled user's ID
}

export default function SmartSelfieAuthenticationScreen({ onBack, userId }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.header,
          { paddingTop: insets.top, height: 56 + insets.top },
        ]}
      >
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Smart Selfie Auth</Text>
        <View style={styles.backButton} />
      </View>

      <SmartSelfieAuthenticationView
        userId={userId}
        showInstructions={true}
        showAttribution={true}
        allowAgentMode={false}
        extraPartnerParams={[
          { key: 'flow', value: 'smart-selfie-authentication' },
        ]}
        onSuccess={e => {
          try {
            const payload = JSON.parse(e.nativeEvent.result);
            console.log('SmartSelfieAuthentication Success:', payload);
          } catch (err) {
            console.log('SmartSelfieAuthentication Success (raw):', e.nativeEvent.result);
          }
          onBack();
        }}
        onError={e => {
          console.error('SmartSelfieAuthentication Error:', e.nativeEvent.error);
          onBack();
        }}
        style={styles.viewContainer}
      />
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
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  backButton: {
    padding: 8,
    minWidth: 60,
  },
  backText: {
    fontSize: 16,
    color: '#007AFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  viewContainer: {
    flex: 1,
  },
});