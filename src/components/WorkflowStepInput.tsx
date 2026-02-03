import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Text } from 'react-native-paper';
import { WorkflowStep } from '@/types/workflow';
import { COLORS } from '@/constants/colors';
import TimePicker from './TimePicker';
import EnhancedListInput from './EnhancedListInput';

interface WorkflowStepInputProps {
  step: WorkflowStep;
  value: any;
  onChange: (value: any) => void;
  error?: string;
}

export default function WorkflowStepInput({ step, value, onChange, error }: WorkflowStepInputProps) {
  const handleTimeRangeChange = (field: 'start' | 'end', time24: string) => {
    const current = value || { start: '08:30', end: '10:30' };
    onChange({ ...current, [field]: time24 });
  };

  switch (step.inputType) {
    case 'text':
      return (
        <TextInput
          label={step.title}
          value={value || ''}
          onChangeText={onChange}
          placeholder={step.placeholder}
          mode="outlined"
          style={styles.input}
          error={!!error}
          multiline={false}
        />
      );

    case 'textarea':
      return (
        <TextInput
          label={step.title}
          value={value || ''}
          onChangeText={onChange}
          placeholder={step.placeholder}
          mode="outlined"
          style={styles.textArea}
          multiline
          numberOfLines={6}
          error={!!error}
        />
      );

    case 'list':
      const listValue = Array.isArray(value) ? value : [];
      // Support tasks (step 3): max 3, Big 3 (step 6): exactly 3
      const maxItems = step.id === 3 ? 3 : step.id === 6 ? 3 : undefined;
      
      return (
        <EnhancedListInput
          items={listValue}
          onChange={onChange}
          placeholder={step.placeholder || 'Add item'}
          maxItems={maxItems}
          minLength={5}
          error={error}
        />
      );

    case 'time':
      const timeValue = value || step.defaultValue || { start: '08:30', end: '10:30' };
      return (
        <View style={styles.timeContainer}>
          <TimePicker
            label="Start Time"
            value={timeValue.start}
            onChange={(time24) => handleTimeRangeChange('start', time24)}
            error={!!error}
          />
          <TimePicker
            label="End Time"
            value={timeValue.end}
            onChange={(time24) => handleTimeRangeChange('end', time24)}
            error={!!error}
          />
          {error && (
            <Text variant="bodySmall" style={styles.error}>
              {error}
            </Text>
          )}
        </View>
      );

    case 'multi-select':
      // Use enhanced list input for multi-select
      const multiSelectValue = Array.isArray(value) ? value : [];
      return (
        <EnhancedListInput
          items={multiSelectValue}
          onChange={onChange}
          placeholder={step.placeholder || 'Add item'}
          minLength={5}
          error={error}
        />
      );

    default:
      return null;
  }
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.surface,
    marginBottom: 16,
  },
  textArea: {
    backgroundColor: COLORS.surface,
    marginBottom: 16,
    minHeight: 120,
  },
  timeContainer: {
    marginBottom: 16,
  },
  error: {
    color: COLORS.error,
    marginTop: 4,
    marginLeft: 4,
  },
});
