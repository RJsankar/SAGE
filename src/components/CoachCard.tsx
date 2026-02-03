import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, Chip } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { Coach } from '@/types/coach';
import { COLORS } from '@/constants/colors';
import QUOTES from '@/constants/quotes.json';

interface CoachCardProps {
  coach: Coach;
}

export default function CoachCard({ coach }: CoachCardProps) {
  const navigation = useNavigation();
  
  // Select a quote matching coach's frameworks
  const quotes = QUOTES.filter(q => 
    coach.frameworks.some(f => q.frameworks.includes(f))
  );
  const quote = quotes.length > 0 
    ? quotes[Math.floor(Math.random() * quotes.length)]
    : null;

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('CoachDetail' as never, { coachId: coach.id } as never)}
      activeOpacity={0.7}
    >
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.title}>
            {coach.icon} {coach.name}
          </Text>
          
          <View style={styles.frameworksContainer}>
            {coach.frameworks.map(framework => (
              <Chip key={framework} style={styles.chip} textStyle={styles.chipText}>
                {framework}
              </Chip>
            ))}
          </View>
          
          <Text variant="bodySmall" style={styles.timeEstimate}>
            ⏱️ {coach.timeEstimate}
          </Text>
          
          {quote && (
            <Text variant="bodySmall" style={styles.quote} numberOfLines={2}>
              "{quote.text}"
            </Text>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    backgroundColor: COLORS.surface,
  },
  title: {
    color: COLORS.text,
    marginBottom: 12,
  },
  frameworksContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: COLORS.primary + '20',
  },
  chipText: {
    fontSize: 12,
  },
  timeEstimate: {
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  quote: {
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    marginTop: 8,
  },
});
