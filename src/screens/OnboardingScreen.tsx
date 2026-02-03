import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useUserContextStore } from '@/store/userContextStore';
import { COLORS } from '@/constants/colors';
import { formatTimeForStorage } from '@/utils/timeFormat';

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const { setGoals, setProjects, setDeepWorkWindow, saveContext } = useUserContextStore();
  
  const [goals, setGoalsLocal] = useState('');
  const [projects, setProjectsLocal] = useState('');
  const [deepWorkStart, setDeepWorkStart] = useState('8:30 AM');
  const [deepWorkEnd, setDeepWorkEnd] = useState('10:30 AM');

  const handleSave = async () => {
    // Convert goals and projects to arrays
    const goalsArray = goals.split('\n').filter(g => g.trim().length > 0);
    const projectsArray = projects.split('\n').filter(p => p.trim().length > 0);
    
    // Convert time format
    const start24 = formatTimeForStorage(deepWorkStart);
    const end24 = formatTimeForStorage(deepWorkEnd);
    
    setGoals(goalsArray);
    setProjects(projectsArray);
    setDeepWorkWindow({ start: start24, end: end24 });
    
    await saveContext();
    
    // Navigate to home
    navigation.navigate('Home' as never);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="headlineMedium" style={styles.title}>
        Let's personalize your coaching
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        This helps Simon give you better advice
      </Text>

      <TextInput
        label="What are your top 3 goals right now?"
        value={goals}
        onChangeText={setGoalsLocal}
        multiline
        numberOfLines={4}
        style={styles.input}
        mode="outlined"
        placeholder="Enter your goals (one per line)"
      />

      <TextInput
        label="What projects are you actively working on?"
        value={projects}
        onChangeText={setProjectsLocal}
        multiline
        numberOfLines={4}
        style={styles.input}
        mode="outlined"
        placeholder="Enter your projects (one per line)"
      />

      <View style={styles.timeContainer}>
        <Text variant="bodyLarge" style={styles.timeLabel}>
          What's your typical deep work window?
        </Text>
        <TextInput
          label="Start Time"
          value={deepWorkStart}
          onChangeText={setDeepWorkStart}
          style={styles.timeInput}
          mode="outlined"
          placeholder="8:30 AM"
        />
        <TextInput
          label="End Time"
          value={deepWorkEnd}
          onChangeText={setDeepWorkEnd}
          style={styles.timeInput}
          mode="outlined"
          placeholder="10:30 AM"
        />
      </View>

      <Button
        mode="contained"
        onPress={handleSave}
        style={styles.button}
        contentStyle={styles.buttonContent}
      >
        Save & Continue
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
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
    backgroundColor: COLORS.surface,
  },
  timeContainer: {
    marginBottom: 24,
  },
  timeLabel: {
    color: COLORS.text,
    marginBottom: 8,
  },
  timeInput: {
    marginBottom: 8,
    backgroundColor: COLORS.surface,
  },
  button: {
    marginTop: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
