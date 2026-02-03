import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Snackbar } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useWorkflowStore } from '@/store/workflowStore';
import { useCoachStore } from '@/store/coachStore';
import { useUserContextStore } from '@/store/userContextStore';
import { getWorkflowById } from '@/constants/workflows';
import { validateWorkflowStep } from '@/utils/validation';
import { getStepDefaultValue } from '@/utils/workflowTemplates';
import { COLORS } from '@/constants/colors';
import WorkflowStepView from '@/components/WorkflowStepView';
import WorkflowCompletion from '@/components/WorkflowCompletion';

export default function WorkflowScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const workflowId = (route.params as any)?.workflowId || 'daily-planning';
  
  const {
    workflowProgress,
    startWorkflow,
    nextStep,
    previousStep,
    updateStepData,
    completeWorkflow,
    loadWorkflowProgress,
  } = useWorkflowStore();
  
  const { activeCoach } = useCoachStore();
  const userContext = useUserContextStore();
  const workflow = getWorkflowById(workflowId);
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showCompletion, setShowCompletion] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useEffect(() => {
    if (!workflowProgress && workflow) {
      // Try to load existing workflow first
      loadWorkflowProgress(workflowId).then(() => {
        // If no existing workflow and we have a coach, start new one
        const currentProgress = useWorkflowStore.getState().workflowProgress;
        if (!currentProgress && activeCoach) {
          startWorkflow(workflowId, activeCoach.id);
          
          // Pre-fill with template data after workflow starts
          requestAnimationFrame(() => {
            const stepData: any = {};
            if (workflowId === 'daily-planning') {
              stepData.deepWorkBlock = userContext.deepWorkWindow.start;
              stepData.shutdownTime = userContext.deepWorkWindow.end;
              stepData.shutdownRitual = "Set tomorrow's One Thing";
            } else if (workflowId === 'weekly-review') {
              // Pre-fill projects and goals for weekly review
              if (userContext.projects.length > 0) {
                stepData.projectStatuses = userContext.projects.map(name => ({ name, status: '' }));
              }
              if (userContext.goals.length > 0) {
                stepData.goalProgress = userContext.goals.map(goal => ({ goal, progress: '' }));
              }
            }
            if (Object.keys(stepData).length > 0) {
              updateStepData(stepData);
            }
          });
        }
      });
    }
  }, [workflowId, workflow, activeCoach]);

  if (!workflow || !workflowProgress) {
    return (
      <View style={styles.container}>
        <Button onPress={() => navigation.goBack()}>Back</Button>
      </View>
    );
  }

  if (showCompletion) {
    return (
      <WorkflowCompletion
        workflowName={workflow.name}
        onStartAgain={() => {
          if (activeCoach) {
            startWorkflow(workflowId, activeCoach.id);
            setShowCompletion(false);
          }
        }}
        onDone={() => {
          navigation.goBack();
        }}
      />
    );
  }

  const currentStepNumber = workflowProgress.currentStep;
  const currentStep = workflow.steps.find(s => s.id === currentStepNumber);
  
  if (!currentStep) {
    return (
      <View style={styles.container}>
        <Button onPress={() => navigation.goBack()}>Back</Button>
      </View>
    );
  }

  const isFirstStep = currentStepNumber === 1;
  const isLastStep = currentStepNumber === workflow.steps.length;

  // Get current step value
  const getStepValue = () => {
    const stepData = workflowProgress.stepData;
    
    // Check for template/default value first
    const templateValue = getStepDefaultValue(workflowId, currentStepNumber, userContext);
    
    switch (workflowId) {
      case 'daily-planning':
        switch (currentStepNumber) {
          case 1: return stepData.constraints || '';
          case 2: return stepData.oneThingGoal || '';
          case 3: return stepData.supportTasks || [];
          case 4: return stepData.deepWorkBlock 
            ? { start: stepData.deepWorkBlock, end: stepData.shutdownTime || userContext.deepWorkWindow.end }
            : templateValue || { start: userContext.deepWorkWindow.start, end: userContext.deepWorkWindow.end };
          case 5: return stepData.adminBlock 
            ? { start: stepData.adminBlock, end: stepData.shutdownTime || '15:00' }
            : { start: '14:00', end: '15:00' };
          case 6: return stepData.shutdownRitual || templateValue || "Set tomorrow's One Thing";
          default: return null;
        }
      case 'weekly-review':
        switch (currentStepNumber) {
          case 1: return stepData.brainDump || '';
          case 2: {
            // Return project names array for list input
            if (stepData.projectStatuses && stepData.projectStatuses.length > 0) {
              return stepData.projectStatuses.map((p: any) => p.name || p);
            }
            return templateValue || userContext.projects || [];
          }
          case 3: return stepData.nextActions?.map((a: any) => a.action || a) || [];
          case 4: return stepData.calendarReview || '';
          case 5: {
            // Return goal strings for list input
            if (stepData.goalProgress && stepData.goalProgress.length > 0) {
              return stepData.goalProgress.map((g: any) => {
                if (typeof g === 'string') return g;
                return `${g.goal || ''} - ${g.progress || ''}`.trim();
              });
            }
            return templateValue || userContext.goals.map(g => `${g} - `) || [];
          }
          case 6: return stepData.big3 || [];
          case 7: return stepData.rhythmBlocks || {};
          default: return null;
        }
      case 'triage-inbox':
        switch (currentStepNumber) {
          case 1: return stepData.inboxItems?.map(i => i.text) || [];
          case 2: return stepData.twoMinuteActions || [];
          case 3: return stepData.paraCategories || [];
          case 4: return stepData.nextActions?.map(a => a.action) || [];
          case 5: return stepData.scheduledActions?.map(a => `${a.action} at ${a.time}`) || [];
          default: return null;
        }
      default:
        return null;
    }
  };

  const handleStepValueChange = (value: any) => {
    const stepData: any = {};
    
    switch (workflowId) {
      case 'daily-planning':
        switch (currentStepNumber) {
          case 1: stepData.constraints = value; break;
          case 2: stepData.oneThingGoal = value; break;
          case 3: stepData.supportTasks = value; break;
          case 4: stepData.deepWorkBlock = value?.start; break;
          case 5: stepData.adminBlock = value?.start; break;
          case 6: stepData.shutdownRitual = value; break;
        }
        break;
      case 'weekly-review':
        switch (currentStepNumber) {
          case 1: stepData.brainDump = value; break;
          case 2: {
            // Handle both string array and object array
            stepData.projectStatuses = Array.isArray(value)
              ? value.map((v: string | any) => {
                  if (typeof v === 'string') {
                    return { name: v, status: '' };
                  }
                  return v;
                })
              : [];
            break;
          }
          case 3: {
            stepData.nextActions = Array.isArray(value)
              ? value.map((v: string | any) => {
                  if (typeof v === 'string') {
                    return { project: '', action: v };
                  }
                  return v;
                })
              : [];
            break;
          }
          case 4: stepData.calendarReview = value; break;
          case 5: {
            // Parse goal progress strings like "Goal - Progress"
            stepData.goalProgress = Array.isArray(value)
              ? value.map((v: string | any) => {
                  if (typeof v === 'string') {
                    const parts = v.split(' - ');
                    return { goal: parts[0] || v, progress: parts[1] || '' };
                  }
                  return v;
                })
              : [];
            break;
          }
          case 6: stepData.big3 = value; break;
          case 7: stepData.rhythmBlocks = value; break;
        }
        break;
      case 'triage-inbox':
        switch (currentStepNumber) {
          case 1: stepData.inboxItems = value.map((v: string) => ({ text: v, category: '' })); break;
          case 2: stepData.twoMinuteActions = value; break;
          case 3: stepData.paraCategories = value; break;
          case 4: stepData.nextActions = value.map((v: string) => ({ project: '', action: v })); break;
          case 5: stepData.scheduledActions = value.map((v: string) => {
            const parts = v.split(' at ');
            return { action: parts[0] || v, time: parts[1] || '' };
          }); break;
        }
        break;
    }
    
    updateStepData(stepData);
    // Clear error for this step
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[`step_${currentStepNumber}`];
      return newErrors;
    });
  };

  const handleNext = () => {
    const stepValue = getStepValue();
    const validation = validateWorkflowStep(
      workflowProgress.stepData,
      currentStepNumber,
      workflowId
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSnackbarMessage('Please fix the errors before continuing');
      setSnackbarVisible(true);
      return;
    }

    if (currentStep.required) {
      if (stepValue === null || stepValue === undefined || 
          (typeof stepValue === 'string' && stepValue.trim().length < 5) ||
          (Array.isArray(stepValue) && stepValue.length === 0)) {
        setErrors({ [`step_${currentStepNumber}`]: 'This field is required' });
        setSnackbarMessage('This field is required');
        setSnackbarVisible(true);
        return;
      }
    }

    if (isLastStep) {
      completeWorkflow();
      setShowCompletion(true);
    } else {
      nextStep();
    }
  };

  const handleSaveAndExit = () => {
    // Save progress and exit (no validation)
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <WorkflowStepView
        step={currentStep}
        currentStep={currentStepNumber}
        totalSteps={workflow.steps.length}
        value={getStepValue()}
        onChange={handleStepValueChange}
        error={errors[`step_${currentStepNumber}`]}
      />

      <View style={styles.footer}>
        <View style={styles.buttonRow}>
          {!isFirstStep && (
            <Button
              mode="outlined"
              onPress={previousStep}
              style={styles.button}
            >
              Back
            </Button>
          )}
          <Button
            mode="outlined"
            onPress={handleSaveAndExit}
            style={styles.button}
          >
            Save & Exit
          </Button>
          <Button
            mode="contained"
            onPress={handleNext}
            style={styles.button}
            contentStyle={styles.buttonContent}
          >
            {isLastStep ? 'Complete' : 'Next'}
          </Button>
        </View>
      </View>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  button: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 4,
  },
});
