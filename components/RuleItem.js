// Rule Item Component - Display individual rule
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';

export default function RuleItem({ rule, onToggle, onEdit, onDelete }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.timeText}>
            {rule.start_time} - {rule.end_time}
          </Text>
          <Text style={styles.daysText}>
            {rule.days && rule.days.length > 0 ? rule.days.join(', ') : 'All days'}
          </Text>
        </View>
        <Switch
          value={rule.enabled}
          onValueChange={() => onToggle(rule.id)}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={rule.enabled ? '#2196F3' : '#f4f3f4'}
        />
      </View>
      
      <Text style={styles.messagePreview} numberOfLines={2}>
        {rule.message_template}
      </Text>
      
      <View style={styles.footer}>
        <Text style={styles.priorityText}>Priority: {rule.priority || 0}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(rule)} style={styles.actionButton}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(rule.id)} style={styles.actionButton}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: {
    flex: 1,
  },
  timeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  daysText: {
    fontSize: 14,
    color: '#666',
  },
  messagePreview: {
    fontSize: 14,
    color: '#444',
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 12,
    color: '#888',
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 16,
  },
  editText: {
    color: '#2196F3',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteText: {
    color: '#f44336',
    fontSize: 14,
    fontWeight: '600',
  },
});
