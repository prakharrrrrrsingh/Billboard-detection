import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Bell } from 'lucide-react-native';
import { theme } from '../lib/theme';

interface AppHeaderProps {
  title: string;
  rightIcon?: React.ReactNode;
  onRightPress?: () => void;
}

export default function AppHeader({ title, rightIcon, onRightPress }: AppHeaderProps) {
  const [notificationCount, setNotificationCount] = useState(3); // Mock notification count

  const handleNotificationPress = () => {
    Alert.alert(
      'Notifications',
      `You have ${notificationCount} new notifications:\n\n• New billboard violation reported nearby\n• Your report #123 has been verified\n• Weekly leaderboard update available`,
      [
        { text: 'Mark All Read', onPress: () => setNotificationCount(0) },
        { text: 'OK', style: 'default' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity style={styles.iconButton} onPress={onRightPress || handleNotificationPress}>
        <View style={styles.notificationContainer}>
          {rightIcon ?? <Bell size={20} color={theme.colors.textPrimary} />}
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {notificationCount > 9 ? '9+' : notificationCount}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    fontSize: 24,
    fontFamily: theme.fonts.bold,
    color: theme.colors.textPrimary,
  },
  iconButton: {
    padding: 8,
  },
  notificationContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: theme.colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  badgeText: {
    color: theme.colors.textPrimary,
    fontSize: 10,
    fontFamily: theme.fonts.bold,
    textAlign: 'center',
  },
});


