import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, ProgressBar } from 'react-native-paper';
import { WorkflowStep } from '@/types/workflow';
import { COLORS } from '@/constants/colors';
import WorkflowStepInput from './WorkflowStepInput';

interface WorkflowStepViewProps {
  step: WorkflowStep;
  currentStep: number;
  totalSteps: number;
  value: any;
  onChange: (value: any) => void;
  error?: string;
}

export default function WorkflowStepView({
  step,
  currentStep,
  totalSteps,
  value,
  onChange,
  error,
}: WorkflowStepViewProps) {
  const progress = currentStep / totalSteps;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text variant="titleSmall" style={styles.stepIndicator}>
          Step {currentStep} of {totalSteps}
        </Text>
        <ProgressBar progress={progress} color={COLORS.primary} style={styles.progressBar} />
      </View>

      <Text variant="headlineSmall" style={styles.title}>
        {step.title}
      </Text>

      <Text variant="bodyLarge" style={styles.description}>
        {step.description}
      </Text>

      {step.required && (
        <Text variant="bodySmall" style={styles.required}>
          * Required
        </Text>
      )}

      <WorkflowStepInput
        step={step}
        value={value}
        onChange={onChange}
        error={error}
      />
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
  header: {
    marginBottom: 24,
  },
  stepIndicator: {
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
  },
  title: {
    color: COLORS.text,
    marginBottom: 12,
  },
  description: {
    color: COLORS.textSecondary,
    marginBottom: 8,
    lineHeight: 24,
  },
  required: {
    color: COLORS.error,
    marginBottom: 16,
  },
});
