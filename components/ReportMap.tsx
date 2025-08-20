import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { TriangleAlert as AlertTriangle, Filter, MapPin } from 'lucide-react-native';
import { theme } from '../lib/theme';

interface Report {
  id: string;
  latitude: number;
  longitude: number;
  violation_type: string;
  status: 'pending' | 'verified' | 'rejected';
  created_at: string;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function ReportMap() {
  const [reports, setReports] = useState<Report[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'verified'>('all');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    // Mock data for demonstration
    const mockReports: Report[] = [
      {
        id: '1',
        latitude: 37.7749,
        longitude: -122.4194,
        violation_type: 'Size Violation',
        status: 'pending',
        created_at: '2025-01-20T10:30:00Z',
      },
      {
        id: '2',
        latitude: 37.7849,
        longitude: -122.4094,
        violation_type: 'Placement Issue',
        status: 'verified',
        created_at: '2025-01-19T15:45:00Z',
      },
      {
        id: '3',
        latitude: 37.7649,
        longitude: -122.4294,
        violation_type: 'Structural Damage',
        status: 'pending',
        created_at: '2025-01-18T09:15:00Z',
      },
    ];
    setReports(mockReports);
  };

  const filteredReports = reports.filter(report => 
    filterStatus === 'all' || report.status === filterStatus
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return theme.colors.success;
      case 'pending': return theme.colors.warning;
      case 'rejected': return theme.colors.error;
      default: return theme.colors.textMuted;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        {['all', 'pending', 'verified'].map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.filterTab,
              filterStatus === status && styles.activeFilterTab,
            ]}
            onPress={() => setFilterStatus(status as any)}>
            <Text
              style={[
                styles.filterTabText,
                filterStatus === status && styles.activeFilterTabText,
              ]}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.mapPlaceholder}>
        <MapPin size={48} color={theme.colors.textMuted} />
        <Text style={styles.mapPlaceholderText}>
          Interactive Map View
        </Text>
        <Text style={styles.mapPlaceholderSubtext}>
          Shows reported billboards and violation hotspots
        </Text>
      </View>

      <View style={styles.reportsList}>
        {filteredReports.map((report) => (
          <View key={report.id} style={styles.reportCard}>
            <View style={styles.reportHeader}>
              <AlertTriangle size={20} color={getStatusColor(report.status)} />
              <Text style={styles.reportType}>{report.violation_type}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(report.status) }]}>
                <Text style={styles.statusText}>{report.status.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.reportLocation}>
              Lat: {report.latitude.toFixed(4)}, Lng: {report.longitude.toFixed(4)}
            </Text>
            <Text style={styles.reportDate}>
              {new Date(report.created_at).toLocaleDateString()}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeFilterTab: {
    backgroundColor: theme.colors.primary,
  },
  filterTabText: {
    fontSize: 14,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.textMuted,
  },
  activeFilterTabText: {
    color: theme.colors.textPrimary,
  },
  mapPlaceholder: {
    backgroundColor: theme.colors.surfaceCard,
    margin: 20,
    height: 200,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.textPrimary,
    marginTop: 12,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  reportsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  reportCard: {
    backgroundColor: theme.colors.surfaceCard,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reportType: {
    fontSize: 16,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.textPrimary,
    marginLeft: 8,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontFamily: theme.fonts.bold,
    color: theme.colors.textPrimary,
  },
  reportLocation: {
    fontSize: 14,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
    marginBottom: 4,
  },
  reportDate: {
    fontSize: 12,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
});