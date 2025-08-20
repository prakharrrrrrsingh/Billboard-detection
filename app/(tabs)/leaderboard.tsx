import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import Leaderboard from '../../components/Leaderboard';
import AppHeader from '../../components/AppHeader';
import { theme } from '../../lib/theme';

export default function LeaderboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Leaderboard" />
      <Leaderboard />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});