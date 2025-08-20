import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Award, Star, Crown } from 'lucide-react-native';
import { theme } from '../lib/theme';

interface LeaderboardUser {
  id: string;
  name: string;
  points: number;
  reports: number;
  verified: number;
  rank: number;
}

export default function Leaderboard() {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'all'>('week');

  useEffect(() => {
    loadLeaderboard();
  }, [timeframe]);

  const loadLeaderboard = async () => {
    // Mock leaderboard data
    const mockUsers: LeaderboardUser[] = [
      { id: '1', name: 'Sarah Chen', points: 2450, reports: 35, verified: 32, rank: 1 },
      { id: '2', name: 'Mike Johnson', points: 2180, reports: 28, verified: 26, rank: 2 },
      { id: '3', name: 'Alex Rodriguez', points: 1950, reports: 31, verified: 23, rank: 3 },
      { id: '4', name: 'Emma Watson', points: 1720, reports: 22, verified: 20, rank: 4 },
      { id: '5', name: 'David Kim', points: 1480, reports: 19, verified: 17, rank: 5 },
      { id: '6', name: 'Lisa Zhang', points: 1290, reports: 16, verified: 15, rank: 6 },
      { id: '7', name: 'John Smith', points: 1150, reports: 14, verified: 13, rank: 7 },
      { id: '8', name: 'You', points: 985, reports: 12, verified: 11, rank: 8 },
    ];
    setUsers(mockUsers);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown size={24} color="#FFD700" />;
      case 2: return <Award size={24} color="#C0C0C0" />;
      case 3: return <Award size={24} color="#CD7F32" />;
      default: return <Star size={24} color={theme.colors.textMuted} />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return '#FFD700';
      case 2: return '#C0C0C0';
      case 3: return '#CD7F32';
      default: return theme.colors.textMuted;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.timeframeContainer}>
        {['week', 'month', 'all'].map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.timeframeTab,
              timeframe === period && styles.activeTimeframeTab,
            ]}
            onPress={() => setTimeframe(period as any)}>
            <Text
              style={[
                styles.timeframeText,
                timeframe === period && styles.activeTimeframeText,
              ]}>
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.leaderboardList} showsVerticalScrollIndicator={false}>
        {users.map((user) => (
          <View
            key={user.id}
            style={[
              styles.userCard,
              user.name === 'You' && styles.currentUserCard,
            ]}>
            <View style={styles.rankContainer}>
              {getRankIcon(user.rank)}
              <Text style={[styles.rankText, { color: getRankColor(user.rank) }]}>
                #{user.rank}
              </Text>
            </View>

            <View style={styles.userInfo}>
              <Text style={[styles.userName, user.name === 'You' && styles.currentUserName]}>
                {user.name}
              </Text>
              <Text style={styles.userStats}>
                {user.reports} reports • {user.verified} verified
              </Text>
            </View>

            <View style={styles.pointsContainer}>
              <Text style={styles.points}>{user.points.toLocaleString()}</Text>
              <Text style={styles.pointsLabel}>points</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  timeframeContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  timeframeTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeTimeframeTab: {
    backgroundColor: theme.colors.primary,
  },
  timeframeText: {
    fontSize: 14,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.textMuted,
  },
  activeTimeframeText: {
    color: theme.colors.textPrimary,
  },
  leaderboardList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  currentUserCard: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
  },
  rankContainer: {
    alignItems: 'center',
    marginRight: 16,
    minWidth: 50,
  },
  rankText: {
    fontSize: 12,
    fontFamily: theme.fonts.bold,
    marginTop: 4,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontFamily: theme.fonts.semiBold,
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  currentUserName: {
    color: theme.colors.primary,
  },
  userStats: {
    fontSize: 14,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
  pointsContainer: {
    alignItems: 'flex-end',
  },
  points: {
    fontSize: 18,
    fontFamily: theme.fonts.bold,
    color: theme.colors.textPrimary,
  },
  pointsLabel: {
    fontSize: 12,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
});