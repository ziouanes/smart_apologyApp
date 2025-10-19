// Add/Edit Rule Screen
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import TimeRangePicker from '../components/TimeRangePicker';
import storageService from '../services/storageService';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function AddRuleScreen({ navigation, route }) {
  const editingRule = route.params?.rule;
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [selectedDays, setSelectedDays] = useState([]);
  const [priority, setPriority] = useState('5');
  const [messageTemplate, setMessageTemplate] = useState('');

  useEffect(() => {
    if (editingRule) {
      setStartTime(editingRule.start_time);
      setEndTime(editingRule.end_time);
      setSelectedDays(editingRule.days || []);
      setPriority(String(editingRule.priority || 5));
      setMessageTemplate(editingRule.message_template);
    }
  }, [editingRule]);

  const toggleDay = (day) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const validateTimeFormat = (time) => {
    const regex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return regex.test(time);
  };

  const handleSave = async () => {
    // Validation
    if (!validateTimeFormat(startTime)) {
      Alert.alert('Error', 'Invalid start time format. Use HH:MM (e.g., 09:00)');
      return;
    }
    if (!validateTimeFormat(endTime)) {
      Alert.alert('Error', 'Invalid end time format. Use HH:MM (e.g., 17:00)');
      return;
    }
    if (!messageTemplate.trim()) {
      Alert.alert('Error', 'Please enter a message template');
      return;
    }

    const rule = {
      id: editingRule?.id || `rule_${Date.now()}`,
      start_time: startTime,
      end_time: endTime,
      days: selectedDays,
      priority: parseInt(priority) || 5,
      message_template: messageTemplate,
      enabled: editingRule?.enabled ?? true
    };

    await storageService.saveRule(rule);
    Alert.alert('Success', `Rule ${editingRule ? 'updated' : 'created'} successfully!`);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          {editingRule ? '✏️ Edit Rule' : '➕ Add New Rule'}
        </Text>

        {/* Time Range */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Time Range</Text>
          <TimeRangePicker
            startTime={startTime}
            endTime={endTime}
            onStartChange={setStartTime}
            onEndChange={setEndTime}
          />
        </View>

        {/* Days Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Days</Text>
          <Text style={styles.sectionHint}>Leave empty for all days</Text>
          <View style={styles.daysContainer}>
            {DAYS.map(day => (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayButton,
                  selectedDays.includes(day) && styles.dayButtonActive
                ]}
                onPress={() => toggleDay(day)}
              >
                <Text style={[
                  styles.dayText,
                  selectedDays.includes(day) && styles.dayTextActive
                ]}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Priority */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Priority (1-10)</Text>
          <TextInput
            style={styles.input}
            value={priority}
            onChangeText={setPriority}
            placeholder="5"
            keyboardType="number-pad"
            maxLength={2}
          />
        </View>

        {/* Message Template */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Message Template</Text>
          <TextInput
            style={styles.textArea}
            value={messageTemplate}
            onChangeText={setMessageTemplate}
            placeholder="Sorry I missed your call {{contact_name}}! I'll get back to you soon."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <Text style={styles.hint}>
            💡 Available placeholders: {'{'}{'{'} contact_name {'}'}{'}'},  {'{'}{'{'}time{'}'}{'}'} 
          </Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {editingRule ? '💾 Update Rule' : '➕ Create Rule'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  sectionHint: {
    fontSize: 13,
    color: '#999',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fafafa',
    minHeight: 100,
  },
  hint: {
    fontSize: 12,
    color: '#2196F3',
    marginTop: 8,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  dayButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: 'white',
  },
  dayButtonActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  dayText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  dayTextActive: {
    color: 'white',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
