import * as Notifications from 'expo-notifications';
import { NudgeType, NotificationPreferences } from '@/types/notification';
import { getCoachById } from '@/constants/coaches';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const NUDGE_MESSAGES: Record<NudgeType, { title: string; body: string }> = {
  deep_work: {
    title: 'Deep Work First',
    body: "Morning! Ready for your Deep Work First session? 💪",
  },
  admin_batch: {
    title: 'Admin Batch',
    body: "Admin batch time — inbox to zero in 15 minutes?",
  },
  shutdown_ritual: {
    title: 'Shutdown Ritual',
    body: "Shutdown ritual: Set tomorrow's One Thing 🌅",
  },
  weekly_review: {
    title: 'Weekly Review',
    body: "Weekly Review time — 45 minutes to plan next week",
  },
};

const NUDGE_WORKFLOWS: Record<NudgeType, string> = {
  deep_work: 'deep-work',
  admin_batch: 'triage-inbox',
  shutdown_ritual: 'daily-planning',
  weekly_review: 'weekly-review',
};

export const notificationService = {
  async requestPermissions(): Promise<boolean> {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  },

  async scheduleNudge(
    type: NudgeType,
    time: { hour: number; minute: number },
    daysOfWeek?: number[]
  ): Promise<string> {
    const { title, body } = NUDGE_MESSAGES[type];
    const workflowId = NUDGE_WORKFLOWS[type];
    
    const trigger = daysOfWeek
      ? {
          hour: time.hour,
          minute: time.minute,
          repeats: true,
          weekday: daysOfWeek,
        }
      : {
          hour: time.hour,
          minute: time.minute,
          repeats: true,
        };
    
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: {
          type,
          workflowId,
        },
        sound: true,
      },
      trigger,
    });
    
    return notificationId;
  },

  async cancelNudge(notificationId: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  },

  async cancelAllNudges(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  },

  async updateAllNudges(
    preferences: NotificationPreferences
  ): Promise<void> {
    // Cancel all existing notifications
    await this.cancelAllNudges();
    
    // Schedule new ones based on preferences
    if (preferences.deepWorkFirst.enabled) {
      const [hours, minutes] = preferences.deepWorkFirst.time.split(':').map(Number);
      await this.scheduleNudge('deep_work', { hour: hours, minute: minutes });
    }
    
    if (preferences.adminBatch.enabled) {
      const [hours, minutes] = preferences.adminBatch.time.split(':').map(Number);
      await this.scheduleNudge('admin_batch', { hour: hours, minute: minutes });
    }
    
    if (preferences.shutdownRitual.enabled) {
      const [hours, minutes] = preferences.shutdownRitual.time.split(':').map(Number);
      await this.scheduleNudge('shutdown_ritual', { hour: hours, minute: minutes });
    }
    
    if (preferences.weeklyReview.enabled) {
      const [hours, minutes] = preferences.weeklyReview.time.split(':').map(Number);
      await this.scheduleNudge('weekly_review', { hour: hours, minute: minutes }, [5]); // Friday
    }
  },

  handleNotificationTap(notification: Notifications.Notification): void {
    const { type, workflowId, coachId } = notification.request.content.data as any;
    
    // Navigation will be handled by the app's navigation system
    // This is a placeholder - actual navigation happens in the app
    console.log('Notification tapped:', { type, workflowId, coachId });
  },
};

// Set up notification response listener
Notifications.addNotificationResponseReceivedListener((response) => {
  notificationService.handleNotificationTap(response.notification);
});
