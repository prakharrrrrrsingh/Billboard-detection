import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import ReportMap from '../../components/ReportMap';
import AppHeader from '../../components/AppHeader';
import { theme } from '../../lib/theme';

export default function MapScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Violation Reports" />
      <ReportMap />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});