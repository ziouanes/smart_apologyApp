// Rules Screen - Manage time-based rules
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRules } from '../hooks/useRules';
import RuleItem from '../components/RuleItem';

export default function RulesScreen({ navigation }) {
  const { rules, loading, toggleRule, deleteRule } = useRules();

  const handleEdit = (rule) => {
    navigation.navigate('AddRule', { rule });
  };

  const handleDelete = (ruleId) => {
    Alert.alert(
      'Delete Rule',
      'Are you sure you want to delete this rule?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteRule(ruleId)
        }
      ]
    );
  };

  const handleAddNew = () => {
    navigation.navigate('AddRule', { rule: null });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>📋 Time Rules</Text>
          <Text style={styles.subtitle}>
            {rules.length} rule{rules.length !== 1 ? 's' : ''} configured
          </Text>
        </View>

        {loading ? (
          <Text style={styles.loadingText}>Loading rules...</Text>
        ) : rules.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No rules yet!</Text>
            <Text style={styles.emptySubtext}>
              Create your first rule to start automating apology messages
            </Text>
          </View>
        ) : (
          rules.map(rule => (
            <RuleItem
              key={rule.id}
              rule={rule}
              onToggle={toggleRule}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={handleAddNew}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  loadingText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bbb',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: 'white',
    fontWeight: '300',
  },
});
