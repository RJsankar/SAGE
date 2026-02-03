import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { GiftedChat, IMessage } from 'react-native-gifted-chat';
import { FAB } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useChatStore } from '@/store/chatStore';
import { useUserContextStore } from '@/store/userContextStore';
import { useCoachStore } from '@/store/coachStore';
import { streamChatCompletions } from '@/services/openaiService';
import { extractFrameworkTags } from '@/utils/frameworkExtractor';
import { COLORS } from '@/constants/colors';
import { ChatMessage } from '@/types/chat';
import QUOTES from '@/constants/quotes.json';

export default function ChatScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const coachId = (route.params as any)?.coachId || 'daily-planning';
  
  const { currentSession, messages, isLoading, startSession, sendMessage: sendMessageToStore, isOnline } = useChatStore();
  const userContext = useUserContextStore();
  const { getCoachById } = useCoachStore();
  const coach = getCoachById(coachId);
  
  const [sessionQuote, setSessionQuote] = useState<string>('');

  useEffect(() => {
    if (!currentSession) {
      startSession(coachId);
      // Select a quote for this session
      const quotes = QUOTES.filter(q => 
        coach?.frameworks.some(f => q.frameworks.includes(f))
      );
      if (quotes.length > 0) {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setSessionQuote(`"${randomQuote.text}" - ${randomQuote.author}`);
      }
    }
  }, []);

  const onSend = useCallback(async (newMessages: IMessage[] = []) => {
    if (!coach || !isOnline) return;
    
    const userMessage = newMessages[0];
    await sendMessageToStore(userMessage.text);
    
    // Stream response
    const currentMessages = useChatStore.getState().messages;
    let fullResponse = '';
    const responseMessage: ChatMessage = {
      _id: `msg_${Date.now()}`,
      text: '',
      createdAt: new Date(),
      user: {
        _id: 'coach',
        name: 'S(ai)mon',
      },
      isCoach: true,
    };
    
    try {
      const responseStream = streamChatCompletions(
        currentMessages,
        {
          goals: userContext.goals,
          projects: userContext.projects,
          deepWorkWindow: userContext.deepWorkWindow,
        },
        coach
      );
      
      for await (const chunk of responseStream) {
        fullResponse += chunk;
        responseMessage.text = fullResponse;
        useChatStore.setState({
          messages: GiftedChat.append(currentMessages, [responseMessage]),
        });
      }
      
      // Extract framework tags after response completes
      const tags = extractFrameworkTags(fullResponse);
      responseMessage.frameworkTags = tags;
      
      // Update final message with tags
      useChatStore.setState({
        messages: GiftedChat.append(currentMessages, [responseMessage]),
      });
      
      // Save session
      useChatStore.getState().saveSession();
    } catch (error: any) {
      console.error('Chat error:', error);
      useChatStore.setState({ error: error.message });
    }
  }, [coach, userContext, isOnline]);

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{
          _id: 'user',
        }}
        renderBubble={(props) => (
          <View
            style={[
              styles.bubble,
              props.currentMessage?.user._id === 'coach' ? styles.coachBubble : styles.userBubble,
            ]}
          >
            {props.currentMessage?.text && (
              <GiftedChat.Bubble {...props} />
            )}
            {props.currentMessage?.frameworkTags && (
              <View style={styles.tagsContainer}>
                {props.currentMessage.frameworkTags.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    {/* Framework tags would be rendered here */}
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
        isLoadingEarlier={isLoading}
        placeholder={isOnline ? "Type a message..." : "Offline - Connect to chat"}
        textInputProps={{
          editable: isOnline,
        }}
      />
      
      {sessionQuote && (
        <View style={styles.quoteContainer}>
          {/* Quote display */}
        </View>
      )}
      
      <FAB
        icon="alert"
        style={styles.fab}
        color={COLORS.text}
        onPress={() => {
          // Emergency Coach - to be implemented
          console.log('Emergency Coach');
        }}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  bubble: {
    marginVertical: 4,
  },
  coachBubble: {
    backgroundColor: COLORS.surface,
  },
  userBubble: {
    backgroundColor: COLORS.primary,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  tag: {
    marginRight: 8,
    marginTop: 4,
  },
  quoteContainer: {
    padding: 16,
    backgroundColor: COLORS.surface,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    backgroundColor: COLORS.error,
  },
});
