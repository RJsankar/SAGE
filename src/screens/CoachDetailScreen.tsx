import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Chip } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useCoachStore } from '@/store/coachStore';
import { useWorkflowStore } from '@/store/workflowStore';
import { COLORS } from '@/constants/colors';

export default function CoachDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { getCoachById } = useCoachStore();
  const { shouldDisableWorkflow } = useWorkflowStore();
  
  const coachId = (route.params as any)?.coachId || 'daily-planning';
  const coach = getCoachById(coachId);
  
  if (!coach) {
    return (
      <View style={styles.container}>
        <Text>Coach not found</Text>
      </View>
    );
  }

  const workflowDisabled = coach.workflowId ? shouldDisableWorkflow(coach.workflowId) : false;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="headlineMedium" style={styles.title}>
        {coach.icon} {coach.name}
      </Text>
      
      <Text variant="bodyLarge" style={styles.description}>
        {coach.description}
      </Text>

      <View style={styles.frameworksContainer}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          Frameworks Used
        </Text>
        <View style={styles.chipsContainer}>
          {coach.frameworks.map(framework => (
            <Chip key={framework} style={styles.chip}>
              {framework}
            </Chip>
          ))}
        </View>
      </View>

      <View style={styles.timeContainer}>
        <Text variant="bodyMedium" style={styles.timeEstimate}>
          ⏱️ Estimated time: {coach.timeEstimate}
        </Text>
      </View>

      <Button
        mode="contained"
        onPress={() => navigation.navigate('Chat' as never, { coachId: coach.id } as never)}
        style={styles.button}
        contentStyle={styles.buttonContent}
      >
        Start Coaching Session
      </Button>

      {coach.workflowId && (
        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Workflow' as never, { workflowId: coach.workflowId } as never)}
          style={styles.button}
          contentStyle={styles.buttonContent}
          disabled={workflowDisabled}
        >
          {workflowDisabled ? 'Already Completed' : 'Start Workflow'}
        </Button>
      )}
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
    marginBottom: 16,
  },
  description: {
    color: COLORS.textSecondary,
    marginBottom: 24,
    lineHeight: 24,
  },
  frameworksContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: COLORS.text,
    marginBottom: 12,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  timeContainer: {
    marginBottom: 24,
  },
  timeEstimate: {
    color: COLORS.textSecondary,
  },
  button: {
    marginBottom: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
