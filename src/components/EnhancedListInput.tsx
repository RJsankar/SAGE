import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { TextInput, Button, Chip, Text, IconButton, Card } from 'react-native-paper';
import { COLORS } from '@/constants/colors';

interface EnhancedListInputProps {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  maxItems?: number;
  minLength?: number;
  error?: string;
}

export default function EnhancedListInput({
  items,
  onChange,
  placeholder = 'Add item',
  maxItems,
  minLength = 5,
  error,
}: EnhancedListInputProps) {
  const [newItem, setNewItem] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleAddItem = () => {
    if (newItem.trim().length >= minLength) {
      if (!maxItems || items.length < maxItems) {
        onChange([...items, newItem.trim()]);
        setNewItem('');
      }
    }
  };

  const handleRemoveItem = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleStartEdit = (index: number) => {
    setEditingIndex(index);
    setEditValue(items[index]);
  };

  const handleSaveEdit = () => {
    if (editValue.trim().length >= minLength && editingIndex !== null) {
      const updated = [...items];
      updated[editingIndex] = editValue.trim();
      onChange(updated);
      setEditingIndex(null);
      setEditValue('');
    }
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditValue('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          label={placeholder}
          value={newItem}
          onChangeText={setNewItem}
          mode="outlined"
          style={styles.input}
          onSubmitEditing={handleAddItem}
          right={
            <TextInput.Icon
              icon="plus"
              onPress={handleAddItem}
              disabled={newItem.trim().length < minLength || (maxItems ? items.length >= maxItems : false)}
            />
          }
        />
        {maxItems && (
          <Text variant="bodySmall" style={styles.counter}>
            {items.length} / {maxItems}
          </Text>
        )}
      </View>

      {items.length > 0 && (
        <View style={styles.itemsContainer}>
          {items.map((item, index) => (
            <Card key={index} style={styles.itemCard}>
              <Card.Content style={styles.itemContent}>
                {editingIndex === index ? (
                  <View style={styles.editContainer}>
                    <TextInput
                      value={editValue}
                      onChangeText={setEditValue}
                      mode="flat"
                      style={styles.editInput}
                      autoFocus
                    />
                    <View style={styles.editActions}>
                      <IconButton
                        icon="check"
                        size={20}
                        onPress={handleSaveEdit}
                        disabled={editValue.trim().length < minLength}
                      />
                      <IconButton
                        icon="close"
                        size={20}
                        onPress={handleCancelEdit}
                      />
                    </View>
                  </View>
                ) : (
                  <View style={styles.itemRow}>
                    <Text style={styles.itemText} numberOfLines={2}>
                      {item}
                    </Text>
                    <View style={styles.itemActions}>
                      <IconButton
                        icon="pencil"
                        size={18}
                        onPress={() => handleStartEdit(index)}
                      />
                      <IconButton
                        icon="delete"
                        size={18}
                        onPress={() => handleRemoveItem(index)}
                      />
                    </View>
                  </View>
                )}
              </Card.Content>
            </Card>
          ))}
        </View>
      )}

      {error && (
        <Text variant="bodySmall" style={styles.error}>
          {error}
        </Text>
      )}

      {maxItems && items.length >= maxItems && (
        <Text variant="bodySmall" style={styles.maxReached}>
          Maximum {maxItems} items reached
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: COLORS.surface,
  },
  counter: {
    color: COLORS.textSecondary,
    marginTop: 4,
    marginLeft: 4,
  },
  itemsContainer: {
    gap: 8,
  },
  itemCard: {
    backgroundColor: COLORS.surface,
    marginBottom: 4,
  },
  itemContent: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemText: {
    flex: 1,
    color: COLORS.text,
    marginRight: 8,
  },
  itemActions: {
    flexDirection: 'row',
  },
  editContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  editInput: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  editActions: {
    flexDirection: 'row',
  },
  error: {
    color: COLORS.error,
    marginTop: 4,
    marginLeft: 4,
  },
  maxReached: {
    color: COLORS.warning,
    marginTop: 4,
    marginLeft: 4,
  },
});
