import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { COLORS } from '@/constants/colors';

interface WorkflowCompletionProps {
  workflowName: string;
  onStartAgain: () => void;
  onDone: () => void;
}

export default function WorkflowCompletion({
  workflowName,
  onStartAgain,
  onDone,
}: WorkflowCompletionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="displaySmall" style={styles.emoji}>
          🎯
        </Text>
        <Text variant="headlineMedium" style={styles.title}>
          {workflowName} Complete!
        </Text>
        <Text variant="bodyLarge" style={styles.message}>
          Great work! You've completed your {workflowName.toLowerCase()}. You're all set for a productive day.
        </Text>

        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={onStartAgain}
            style={styles.button}
            contentStyle={styles.buttonContent}
          >
            Start Again
          </Button>
          <Button
            mode="contained"
            onPress={onDone}
            style={styles.button}
            contentStyle={styles.buttonContent}
          >
            Done
          </Button>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 32,
    alignItems: 'center',
    maxWidth: 400,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 24,
  },
  title: {
    color: COLORS.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    color: COLORS.textSecondary,
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  button: {
    width: '100%',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
