import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Button, Text, Portal, Modal } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { COLORS } from '@/constants/colors';
import { formatTimeForDisplay } from '@/utils/timeFormat';

interface TimePickerProps {
  label: string;
  value: string; // "HH:MM" format (24-hour)
  onChange: (time24: string) => void;
  error?: boolean;
}

export default function TimePicker({ label, value, onChange, error }: TimePickerProps) {
  const [showPicker, setShowPicker] = useState(false);
  
  // Convert "HH:MM" to Date object (today with the time)
  const getDateFromTime = (time24: string): Date => {
    const [hours, minutes] = time24.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  };
  
  const [selectedTime, setSelectedTime] = useState(getDateFromTime(value || '08:30'));

  const handleTimeChange = (event: any, date?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    
    if (date) {
      setSelectedTime(date);
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const time24 = `${hours}:${minutes}`;
      onChange(time24);
    }
  };

  const handleConfirm = () => {
    setShowPicker(false);
  };

  return (
    <View style={styles.container}>
      <Button
        mode="outlined"
        onPress={() => setShowPicker(true)}
        style={[styles.button, error && styles.buttonError]}
        contentStyle={styles.buttonContent}
      >
        {formatTimeForDisplay(value || '08:30')}
      </Button>
      <Text variant="bodySmall" style={styles.label}>
        {label}
      </Text>

      {Platform.OS === 'ios' && showPicker && (
        <Portal>
          <Modal
            visible={showPicker}
            onDismiss={() => setShowPicker(false)}
            contentContainerStyle={styles.modal}
          >
            <View style={styles.modalContent}>
              <DateTimePicker
                value={selectedTime}
                mode="time"
                is24Hour={false}
                display="spinner"
                onChange={handleTimeChange}
                style={styles.picker}
              />
              <View style={styles.modalActions}>
                <Button onPress={() => setShowPicker(false)}>Cancel</Button>
                <Button mode="contained" onPress={handleConfirm}>Done</Button>
              </View>
            </View>
          </Modal>
        </Portal>
      )}

      {Platform.OS === 'android' && showPicker && (
        <DateTimePicker
          value={selectedTime}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={handleTimeChange}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  button: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  buttonError: {
    borderColor: COLORS.error,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  label: {
    color: COLORS.textSecondary,
    marginTop: 4,
    marginLeft: 4,
  },
  modal: {
    backgroundColor: COLORS.surface,
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalContent: {
    alignItems: 'center',
  },
  picker: {
    width: '100%',
    height: 200,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
    gap: 8,
  },
});
