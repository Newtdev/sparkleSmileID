import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DocumentVerificationView } from 'react-native-smileid-wrapper';

interface Props {
  onBack: () => void;
}

export default function DocumentVerificationScreen({ onBack }: Props) {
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
        <Text style={styles.headerTitle}>Document Verification</Text>
        <View style={styles.backButton} />
      </View>

      <DocumentVerificationView
        countryCode="KE"
        documentType="NATIONAL_ID"
        captureBothSides={false}
        autoCaptureTimeout={15}
        autoCapture="ManualCaptureOnly"
        idAspectRatio={1.6}
        allowAgentMode={false}
        allowGalleryUpload={true}
        allowNewEnroll={false}
        showInstructions={true}
        showAttribution={true}
        useStrictMode={false}
        skipApiSubmission={false}
        extraPartnerParams={[
          { key: 'demoKey', value: 'demoValue' },
          { key: 'flow', value: 'document-verification' },
        ]}
        onSuccess={e => {
          const {
            selfie,
            documentFrontFile,
            documentBackFile,
            didSubmitDocumentVerificationJob,
          } = e.nativeEvent;
          console.log('DocumentVerification Success:', {
            selfie,
            documentFrontFile,
            documentBackFile,
            didSubmitDocumentVerificationJob,
          });
          onBack();
        }}
        onError={e => {
          const { message, code } = e.nativeEvent;
          console.error('DocumentVerification Error:', { message, code });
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