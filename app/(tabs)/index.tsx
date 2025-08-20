import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import CameraInterface from '../../components/CameraInterface';
import ViolationAnalysis from '../../components/ViolationAnalysis';
import ReportSuccess from '../../components/ReportSuccess';
import AppHeader from '../../components/AppHeader';
import { theme } from '../../lib/theme';
import * as Location from 'expo-location';

type Screen = 'camera' | 'analysis' | 'success';

interface ViolationResult {
  type: string;
  confidence: number;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export default function ReportScreen() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('camera');
  const [capturedImage, setCapturedImage] = useState<string>('');
  const [capturedLocation, setCapturedLocation] = useState<Location.LocationObject | null>(null);

  const handleImageCaptured = (imageUri: string, location: Location.LocationObject) => {
    setCapturedImage(imageUri);
    setCapturedLocation(location);
    setCurrentScreen('analysis');
  };

  const handleSubmitReport = async (violations: ViolationResult[]) => {
    // Here we would submit to Supabase
    // For now, simulate the submission
    console.log('Submitting report with violations:', violations);
    
    // Calculate points based on violations
    const pointsEarned = violations.reduce((total, violation) => {
      const severityPoints = {
        low: 10,
        medium: 25,
        high: 50,
      };
      return total + severityPoints[violation.severity];
    }, 0);

    setCurrentScreen('success');
  };

  const handleContinue = () => {
    setCapturedImage('');
    setCapturedLocation(null);
    setCurrentScreen('camera');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'camera':
        return <CameraInterface onImageCaptured={handleImageCaptured} />;
      case 'analysis':
        return (
          <ViolationAnalysis
            imageUri={capturedImage}
            location={capturedLocation!}
            onSubmitReport={handleSubmitReport}
          />
        );
      case 'success':
        return <ReportSuccess pointsEarned={85} onContinue={handleContinue} />;
      default:
        return <CameraInterface onImageCaptured={handleImageCaptured} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen === 'camera' ? null : (
        <AppHeader title={currentScreen === 'analysis' ? 'Analysis' : 'Success'} />
      )}
      {renderCurrentScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});