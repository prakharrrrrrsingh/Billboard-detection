import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import ProfileSettings from '../../components/ProfileSettings';
import AppHeader from '../../components/AppHeader';
import { theme } from '../../lib/theme';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Profile" />
      <ProfileSettings />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});