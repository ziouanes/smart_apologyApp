// Time Range Picker Component - Simple time input
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function TimeRangePicker({ startTime, endTime, onStartChange, onEndChange }) {
  return (
    <View style={styles.container}>
      <View style={styles.timeInputContainer}>
        <Text style={styles.label}>Start Time</Text>
        <TextInput
          style={styles.input}
          value={startTime}
          onChangeText={onStartChange}
          placeholder="09:00"
          keyboardType="numbers-and-punctuation"
          maxLength={5}
        />
      </View>
      
      <Text style={styles.separator}>→</Text>
      
      <View style={styles.timeInputContainer}>
        <Text style={styles.label}>End Time</Text>
        <TextInput
          style={styles.input}
          value={endTime}
          onChangeText={onEndChange}
          placeholder="17:00"
          keyboardType="numbers-and-punctuation"
          maxLength={5}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timeInputContainer: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  separator: {
    fontSize: 24,
    color: '#2196F3',
    marginHorizontal: 12,
    marginTop: 24,
  },
});
