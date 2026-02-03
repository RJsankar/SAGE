import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useCoachStore } from '@/store/coachStore';
import { useWorkflowStore } from '@/store/workflowStore';
import { COLORS } from '@/constants/colors';
import CoachCard from '@/components/CoachCard';

export default function HomeScreen() {
  const navigation = useNavigation();
  const { availableCoaches, loadCoaches } = useCoachStore();
  const { workflowProgress, loadWorkflowProgress } = useWorkflowStore();

  useEffect(() => {
    loadCoaches();
    // Check for in-progress workflows
    availableCoaches.forEach(coach => {
      if (coach.workflowId) {
        loadWorkflowProgress(coach.workflowId);
      }
    });
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>
          Choose Your Coach
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Get personalized productivity coaching based on proven frameworks
        </Text>
        
        {workflowProgress && !workflowProgress.completed && (
          <Card style={styles.resumeCard}>
            <Card.Content>
              <Text variant="titleMedium">Resume Workflow</Text>
              <Text variant="bodySmall">You have a workflow in progress</Text>
              <Button
                mode="contained"
                onPress={() => navigation.navigate('Workflow' as never)}
                style={styles.resumeButton}
              >
                Resume
              </Button>
            </Card.Content>
          </Card>
        )}

        {availableCoaches.map(coach => (
          <CoachCard key={coach.id} coach={coach} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    color: COLORS.text,
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  resumeCard: {
    marginBottom: 16,
    backgroundColor: COLORS.surface,
  },
  resumeButton: {
    marginTop: 8,
  },
});
