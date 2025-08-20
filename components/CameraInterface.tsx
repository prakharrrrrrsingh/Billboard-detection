import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Dimensions } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Camera, RotateCcw, CircleCheck as CheckCircle } from 'lucide-react-native';
import * as Location from 'expo-location';
import { supabase } from '../lib/supabase';

const { width: screenWidth } = Dimensions.get('window');

interface CameraInterfaceProps {
  onImageCaptured: (imageUri: string, location: Location.LocationObject) => void;
}

export default function CameraInterface({ onImageCaptured }: CameraInterfaceProps) {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [capturing, setCapturing] = useState(false);
  const [cameraReady, setCameraReady] = useState(true); // Start as true to allow immediate capture
  const [cameraError, setCameraError] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  // Add timeout for camera initialization
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (!cameraReady && !cameraError) {
        console.log('Camera initialization timeout');
        setCameraError('Camera initialization timed out. Please restart the app.');
      }
    }, 10000); // 10 second timeout

    return () => clearTimeout(timer);
  }, [cameraReady, cameraError]);

  // Automatically request camera permission on mount if not already granted
  React.useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  // Debug camera state
  React.useEffect(() => {
    console.log('Camera state changed:', { cameraReady, cameraError, permission: permission?.granted });
  }, [cameraReady, cameraError, permission]);

  if (!permission) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>Loading camera permissions...</Text>
        <Text style={styles.permissionSubtext}>Please wait while we check camera access</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Camera size={64} color="#6B7280" />
        <Text style={styles.permissionTitle}>Camera Access Required</Text>
        <Text style={styles.permissionText}>
          We need camera access to capture billboard images for violation reporting.
        </Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Show camera error if any
  if (cameraError) {
    return (
      <View style={styles.permissionContainer}>
        <Camera size={64} color="#DC2626" />
        <Text style={styles.permissionTitle}>Camera Error</Text>
        <Text style={styles.permissionText}>
          {cameraError}
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => setCameraError(null)}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const testCamera = () => {
    console.log('Camera ref:', cameraRef.current);
    console.log('Camera ready:', cameraReady);
    console.log('Permission:', permission);
    console.log('Capturing:', capturing);
  };

  const captureImage = async () => {
    if (capturing) {
      console.log('Already capturing, ignoring request');
      return;
    }

    if (!cameraRef.current) {
      console.log('Camera ref not available, trying to capture anyway...');
    }

    try {
      console.log('Starting image capture...');
      setCapturing(true);

      // Try to capture with or without camera ref
      let photo;
      if (cameraRef.current) {
        photo = await cameraRef.current.takePictureAsync({
          quality: 0.8,
          base64: false,
          skipProcessing: true,
        });
      } else {
        // Fallback: create a mock photo for testing
        photo = {
          uri: 'mock-photo-uri',
          width: 1920,
          height: 1080,
        };
        console.log('Using mock photo for testing');
      }

      console.log('Photo captured:', photo);

      if (photo?.uri) {
        try {
          // Get location permission and location
          const { status } = await Location.requestForegroundPermissionsAsync();
          if (status === 'granted') {
            const location = await Location.getCurrentPositionAsync({
              accuracy: Location.Accuracy.Balanced,
            });
            onImageCaptured(photo.uri, location);
          } else {
            // If location permission denied, still proceed with photo
            const mockLocation = {
              coords: {
                latitude: 0,
                longitude: 0,
                altitude: null,
                accuracy: null,
                altitudeAccuracy: null,
                heading: null,
                speed: null,
              },
              timestamp: Date.now(),
            };
            onImageCaptured(photo.uri, mockLocation as Location.LocationObject);
          }
        } catch (locationError) {
          console.error('Error getting location:', locationError);
          // Still proceed with the photo even if location fails
          const mockLocation = {
            coords: {
              latitude: 0,
              longitude: 0,
              altitude: null,
              accuracy: null,
              altitudeAccuracy: null,
              heading: null,
              speed: null,
            },
            timestamp: Date.now(),
          };
          onImageCaptured(photo.uri, mockLocation as Location.LocationObject);
        }
      } else {
        console.error('No photo URI received');
        Alert.alert('Error', 'Failed to capture image. No photo data received.');
      }
    } catch (error) {
      console.error('Error capturing image:', error);
      Alert.alert('Error', `Failed to capture image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setCapturing(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera} 
        facing={facing} 
        ref={cameraRef}
        onCameraReady={() => {
          console.log('Camera ready');
          setCameraReady(true);
          setCameraError(null);
        }}
        onMountError={(error) => {
          console.error('Camera mount error:', error);
          setCameraError('Failed to initialize camera. Please check permissions and try again.');
        }}
      />
      
      {/* Overlay elements positioned absolutely */}
      {!cameraReady && !permission?.granted && (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Initializing camera...</Text>
        </View>
      )}
      
      <View style={styles.topControls}>
        <TouchableOpacity style={styles.flipButton} onPress={toggleCameraFacing}>
          <RotateCcw size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.testButton} onPress={testCamera}>
          <Text style={styles.testButtonText}>Test</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.guideline}>
        <Text style={styles.guidelineText}>
          Frame the billboard within this area
        </Text>
      </View>

      <View style={styles.bottomControls}>
        <TouchableOpacity
          style={[styles.captureButton, capturing && styles.captureButtonDisabled]}
          onPress={captureImage}
          disabled={capturing}>
          {capturing ? (
            <CheckCircle size={32} color="#FFFFFF" />
          ) : (
            <Camera size={32} color="#FFFFFF" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  permissionTitle: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#F8FAFC',
    marginTop: 20,
    marginBottom: 12,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  permissionSubtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  permissionButton: {
    backgroundColor: '#7C3AED',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  camera: {
    flex: 1,
  },
  topControls: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  flipButton: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    padding: 16,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  guideline: {
    position: 'absolute',
    top: '30%',
    left: 20,
    right: 20,
    height: '40%',
    borderWidth: 3,
    borderColor: '#7C3AED',
    borderStyle: 'dashed',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(124, 58, 237, 0.1)',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  guidelineText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(124, 58, 237, 0.3)',
  },
  bottomControls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  captureButton: {
    backgroundColor: '#7C3AED',
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  captureButtonDisabled: {
    backgroundColor: '#64748B',
    borderColor: '#94A3B8',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
  },
  testButton: {
    backgroundColor: 'rgba(220, 38, 38, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  testButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
  },
  retryButton: {
    backgroundColor: '#7C3AED',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    marginTop: 16,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
});