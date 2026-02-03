import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { theme } from './config/theme';
import { useUserContextStore } from './store/userContextStore';
import { useCoachStore } from './store/coachStore';
import { useChatStore } from './store/chatStore';

// Screens (will create these next)
import HomeScreen from './screens/HomeScreen';
import CoachDetailScreen from './screens/CoachDetailScreen';
import ChatScreen from './screens/ChatScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import SettingsScreen from './screens/SettingsScreen';
import WorkflowScreen from './screens/WorkflowScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="CoachDetail" 
        component={CoachDetailScreen}
        options={{ title: 'Coach Details' }}
      />
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Workflow" 
        component={WorkflowScreen}
        options={{ title: 'Workflow' }}
      />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </Tab.Navigator>
  );
}

function App() {
  const loadContext = useUserContextStore(state => state.loadContext);
  const loadCoaches = useCoachStore(state => state.loadCoaches);
  const checkOnlineStatus = useChatStore(state => state.checkOnlineStatus);
  const context = useUserContextStore(state => ({
    goals: state.goals,
    projects: state.projects,
  }));

  useEffect(() => {
    // Initialize app
    loadCoaches();
    loadContext();
    checkOnlineStatus();
    
    // Check online status periodically
    const interval = setInterval(checkOnlineStatus, 30000); // Every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  const hasContext = context.goals.length > 0 || context.projects.length > 0;

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          {hasContext ? (
            <MainTabs />
          ) : (
            <Stack.Navigator>
              <Stack.Screen 
                name="Onboarding" 
                component={OnboardingScreen}
                options={{ headerShown: false }}
              />
            </Stack.Navigator>
          )}
        </NavigationContainer>
        <StatusBar style="light" />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

export default App;
