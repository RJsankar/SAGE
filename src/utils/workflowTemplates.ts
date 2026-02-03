import { UserContext } from '@/types/user';
import { WorkflowProgress } from '@/types/workflow';

/**
 * Pre-fills workflow data based on user context
 */
export function getWorkflowTemplate(
  workflowId: string,
  userContext: UserContext
): Partial<WorkflowProgress['stepData']> {
  switch (workflowId) {
    case 'daily-planning':
      return {
        // Pre-fill deep work block with user's preference
        deepWorkBlock: userContext.deepWorkWindow.start,
        shutdownTime: userContext.deepWorkWindow.end,
        // Pre-fill shutdown ritual default
        shutdownRitual: "Set tomorrow's One Thing",
      };

    case 'weekly-review':
      return {
        // Pre-fill with user's goals and projects
        goalProgress: userContext.goals.map(goal => ({
          goal,
          progress: '', // User fills this in
        })),
        projectStatuses: userContext.projects.map(project => ({
          name: project,
          status: '', // User fills this in
        })),
      };

    case 'triage-inbox':
      return {
        // No pre-fill for triage inbox
      };

    default:
      return {};
  }
}

/**
 * Gets default values for workflow steps based on user context
 */
export function getStepDefaultValue(
  workflowId: string,
  stepNumber: number,
  userContext: UserContext
): any {
  switch (workflowId) {
    case 'daily-planning':
      if (stepNumber === 4) {
        // Deep work block - use user's preference
        return {
          start: userContext.deepWorkWindow.start,
          end: userContext.deepWorkWindow.end,
        };
      }
      if (stepNumber === 6) {
        // Shutdown ritual - default value
        return "Set tomorrow's One Thing";
      }
      break;

    case 'weekly-review':
      if (stepNumber === 2) {
        // Project statuses - pre-fill with user's projects
        return userContext.projects;
      }
      if (stepNumber === 5) {
        // Goal progress - pre-fill with user's goals
        return userContext.goals.map(goal => `${goal} - `);
      }
      break;

    default:
      return null;
  }

  return null;
}
