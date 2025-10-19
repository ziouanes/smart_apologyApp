// Settings Screen - App configuration
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, Switch, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import storageService from '../services/storageService';

export default function SettingsScreen() {
  const [autoSendEnabled, setAutoSendEnabled] = useState(true);
  const [defaultMessage, setDefaultMessage] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const settings = await storageService.getSettings();
    setAutoSendEnabled(settings.autoSendEnabled);
    setDefaultMessage(settings.defaultMessage);
  };

  const handleSave = async () => {
    await storageService.saveSettings({
      autoSendEnabled,
      defaultMessage
    });
    Alert.alert('Success', 'Settings saved successfully!');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>⚙️ Settings</Text>

        {/* Auto-Send Toggle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Auto-Send Messages</Text>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Enable Auto-Send</Text>
              <Text style={styles.settingDescription}>
                Automatically send apology messages when you miss a call
              </Text>
            </View>
            <Switch
              value={autoSendEnabled}
              onValueChange={setAutoSendEnabled}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={autoSendEnabled ? '#2196F3' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Default Message */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Default Message</Text>
          <Text style={styles.sectionDescription}>
            This message will be used when no rules match the current time
          </Text>
          <TextInput
            style={styles.textArea}
            value={defaultMessage}
            onChangeText={setDefaultMessage}
            placeholder="Enter default apology message..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <Text style={styles.hint}>
            💡 You can use placeholders: {'{'}{'{'} contact_name {'}'}{'}'},  {'{'}{'{'}time{'}'}{'}'} 
          </Text>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>ℹ️ About</Text>
          <Text style={styles.infoText}>Smart Auto Apology Messenger v0.1.0</Text>
          <Text style={styles.infoText}>Demo Mode - Simulated messaging</Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>💾 Save Settings</Text>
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
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: '#999',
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
  infoSection: {
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#1565c0',
    marginBottom: 4,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
