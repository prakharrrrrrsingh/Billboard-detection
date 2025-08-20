import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { TriangleAlert as AlertTriangle, MapPin, Clock, TrendingUp } from 'lucide-react-native';
import * as Location from 'expo-location';

interface ViolationResult {
  type: string;
  confidence: number;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

interface ViolationAnalysisProps {
  imageUri: string;
  location: Location.LocationObject;
  onSubmitReport: (violations: ViolationResult[]) => void;
}

export default function ViolationAnalysis({ imageUri, location, onSubmitReport }: ViolationAnalysisProps) {
  const [analyzing, setAnalyzing] = useState(true);
  const [violations, setViolations] = useState<ViolationResult[]>([]);
  const [address, setAddress] = useState<string>('');

  useEffect(() => {
    analyzeImage();
    getAddressFromCoordinates();
  }, []);

  const analyzeImage = async () => {
    // Simulate AI analysis
    setTimeout(() => {
      const mockViolations: ViolationResult[] = [
        {
          type: 'Size Violation',
          confidence: 0.89,
          description: 'Billboard exceeds permitted dimensions by 15%',
          severity: 'high',
        },
        {
          type: 'Placement Issue',
          confidence: 0.76,
          description: 'Located within 50m of traffic intersection',
          severity: 'medium',
        },
        {
          type: 'Structural Damage',
          confidence: 0.92,
          description: 'Visible rust and deterioration detected',
          severity: 'high',
        },
      ];
      setViolations(mockViolations);
      setAnalyzing(false);
    }, 3000);
  };

  const getAddressFromCoordinates = async () => {
    try {
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        const addr = reverseGeocode[0];
        setAddress(`${addr.street || ''} ${addr.city || ''}, ${addr.region || ''}`);
      }
    } catch (error) {
      console.error('Error getting address:', error);
      setAddress('Unknown location');
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#DC2626';
      case 'medium': return '#D97706';
      case 'low': return '#059669';
      default: return '#6B7280';
    }
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 0.8) return 'High Confidence';
    if (confidence >= 0.6) return 'Medium Confidence';
    return 'Low Confidence';
  };

  if (analyzing) {
    return (
      <View style={styles.container}>
        <View style={styles.analyzingContainer}>
          <TrendingUp size={48} color="#2563EB" />
          <Text style={styles.analyzingTitle}>Analyzing Billboard...</Text>
          <Text style={styles.analyzingText}>
            Our AI is checking for violations, placement issues, and structural problems.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUri }} style={styles.image} />
      </View>

      <View style={styles.locationContainer}>
        <MapPin size={20} color="#6B7280" />
        <Text style={styles.locationText}>{address}</Text>
      </View>

      <View style={styles.resultHeader}>
        <AlertTriangle size={24} color="#DC2626" />
        <Text style={styles.resultTitle}>
          {violations.length} Violations Detected
        </Text>
      </View>

      {violations.map((violation, index) => (
        <View key={index} style={styles.violationCard}>
          <View style={styles.violationHeader}>
            <Text style={styles.violationType}>{violation.type}</Text>
            <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(violation.severity) }]}>
              <Text style={styles.severityText}>{violation.severity.toUpperCase()}</Text>
            </View>
          </View>
          <Text style={styles.violationDescription}>{violation.description}</Text>
          <View style={styles.confidenceContainer}>
            <Clock size={16} color="#6B7280" />
            <Text style={styles.confidenceText}>
              {getConfidenceLabel(violation.confidence)} ({Math.round(violation.confidence * 100)}%)
            </Text>
          </View>
        </View>
      ))}

      <TouchableOpacity
        style={styles.submitButton}
        onPress={() => onSubmitReport(violations)}>
        <Text style={styles.submitButtonText}>Submit Violation Report</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  analyzingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#0F172A',
  },
  analyzingTitle: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#F8FAFC',
    marginTop: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  analyzingText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  imageContainer: {
    padding: 20,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginLeft: 8,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginLeft: 12,
  },
  violationCard: {
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(124, 58, 237, 0.2)',
  },
  violationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  violationType: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  severityText: {
    fontSize: 12,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  violationDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 8,
  },
  confidenceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  confidenceText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginLeft: 4,
  },
  submitButton: {
    backgroundColor: '#7C3AED',
    marginHorizontal: 20,
    marginVertical: 24,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
  },
});