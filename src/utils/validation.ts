import { WorkflowProgress } from '@/types';

/**
 * Validates text input (min 5 characters)
 */
export function validateTextInput(text: string, minLength: number = 5): boolean {
  return text.trim().length >= minLength;
}

/**
 * Validates time range (end > start)
 */
export function validateTimeRange(start: string, end: string): boolean {
  const [startHours, startMinutes] = start.split(':').map(Number);
  const [endHours, endMinutes] = end.split(':').map(Number);
  
  const startTotal = startHours * 60 + startMinutes;
  const endTotal = endHours * 60 + endMinutes;
  
  return endTotal > startTotal;
}

/**
 * Validates workflow step data based on step number
 */
export function validateWorkflowStep(
  stepData: WorkflowProgress['stepData'],
  stepNumber: number,
  workflowId: string
): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  
  if (workflowId === 'daily-planning') {
    if (stepNumber === 1 && (!stepData.constraints || stepData.constraints.length < 5)) {
      errors[`step_${stepNumber}`] = 'Please enter at least one constraint (min 5 characters)';
    }
    if (stepNumber === 2 && (!stepData.oneThingGoal || stepData.oneThingGoal.length < 5)) {
      errors[`step_${stepNumber}`] = 'Please enter your Daily One Thing (min 5 characters)';
    }
    if (stepNumber === 4 && stepData.deepWorkBlock && stepData.shutdownTime) {
      if (!validateTimeRange(stepData.deepWorkBlock, stepData.shutdownTime)) {
        errors[`step_${stepNumber}`] = 'End time must be after start time';
      }
    }
  }
  
  if (workflowId === 'weekly-review') {
    if (stepNumber === 1 && (!stepData.brainDump || stepData.brainDump.length < 5)) {
      errors[`step_${stepNumber}`] = 'Please enter at least one item (min 5 characters)';
    }
    if (stepNumber === 6 && (!stepData.big3 || stepData.big3.length !== 3)) {
      errors[`step_${stepNumber}`] = 'Please select exactly 3 priorities';
    }
  }
  
  if (workflowId === 'triage-inbox') {
    if (stepNumber === 1 && (!stepData.inboxItems || stepData.inboxItems.length === 0)) {
      errors[`step_${stepNumber}`] = 'Please add at least one inbox item';
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
