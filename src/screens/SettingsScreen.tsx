import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, List } from 'react-native-paper';
import { useUserContextStore } from '@/store/userContextStore';
import { storageService } from '@/services/storageService';
import { COLORS } from '@/constants/colors';

export default function SettingsScreen() {
  const { clearContext } = useUserContextStore();

  const handleClearData = async () => {
    await storageService.clearAll();
    clearContext();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="headlineSmall" style={styles.title}>
        Settings
      </Text>

      <List.Section>
        <List.Item
          title="Update Context"
          description="Modify your goals, projects, and preferences"
          left={props => <List.Icon {...props} icon="account-edit" />}
          onPress={() => {
            // Navigate to context update screen
          }}
        />
        <List.Item
          title="Notification Preferences"
          description="Manage your productivity nudges"
          left={props => <List.Icon {...props} icon="bell" />}
          onPress={() => {
            // Navigate to notification settings
          }}
        />
      </List.Section>

      <Button
        mode="outlined"
        onPress={handleClearData}
        style={styles.clearButton}
        textColor={COLORS.error}
      >
        Clear All Data
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
  },
  title: {
    color: COLORS.text,
    marginBottom: 24,
  },
  clearButton: {
    marginTop: 24,
    borderColor: COLORS.error,
  },
});
