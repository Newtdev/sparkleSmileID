import React, { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { initialize } from 'react-native-smileid-wrapper';

import {
  HomeScreen,
  DocumentVerificationScreen,
  SmartSelfieEnrollmentScreen,
  SmartSelfieAuthenticationScreen,
  DefaultFlowScreen,
} from './src/screens';

type Screen =
  | 'home'
  | 'documentVerification'
  | 'smartSelfieEnrollment'
  | 'smartSelfieAuthentication'
  | 'defaultFlow';

export default function App(): React.JSX.Element {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [enrolledUserId, setEnrolledUserId] = useState<string | undefined>();

  useEffect(() => {
    const setupSmileID = async () => {
      try {
        const config = {
          partner_id: 'YOUR_PARTNER_ID',
          auth_token: 'YOUR_AUTH_TOKEN',
          prod_lambda_url: 'https://your-prod-lambda-url',
          test_lambda_url: 'https://your-test-lambda-url',
        };
        await initialize(false, false, config);
        console.log('[SmileID] SDK initialized');
      } catch (error) {
        console.error('[SmileID] Setup failed:', error);
      }
    };
    setupSmileID();
  }, []);

  const navigateHome = () => setCurrentScreen('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'documentVerification':
        return <DocumentVerificationScreen onBack={navigateHome} />;
      case 'smartSelfieEnrollment':
        return <SmartSelfieEnrollmentScreen onBack={navigateHome} />;
      case 'smartSelfieAuthentication':
        return (
          <SmartSelfieAuthenticationScreen
            onBack={navigateHome}
            userId={enrolledUserId}
          />
        );
      case 'defaultFlow':
        return <DefaultFlowScreen onBack={navigateHome} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      {renderScreen()}
    </SafeAreaProvider>
  );
}
