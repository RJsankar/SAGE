export type NudgeType = 'deep_work' | 'admin_batch' | 'shutdown_ritual' | 'weekly_review';

export interface NotificationPreferences {
  deepWorkFirst: {
    enabled: boolean;
    time: string; // "HH:MM" format
  };
  adminBatch: {
    enabled: boolean;
    time: string;
  };
  shutdownRitual: {
    enabled: boolean;
    time: string;
  };
  weeklyReview: {
    enabled: boolean;
    day: number; // 0-6 (Sunday-Saturday), Friday = 5
    time: string;
  };
}
