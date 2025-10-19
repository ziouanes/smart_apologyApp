// Home Screen - Dashboard with event history
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import storageService from '../services/storageService';
import ruleEngine from '../services/ruleEngine';
import whatsappService from '../services/whatsappService';
import callDetector from '../services/callDetector';
import MessagePreviewModal from '../components/MessagePreviewModal';

export default function HomeScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [testPhone, setTestPhone] = useState('+1234567890');
  const [testName, setTestName] = useState('John Doe');
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    loadEvents();
    
    // Start call detector
    callDetector.startListening();
    
    // Listen for missed calls
    const handleMissedCall = async (callData) => {
      await processCall(callData.phoneNumber, callData.contactName);
    };
    
    callDetector.on('missedCall', handleMissedCall);
    
    return () => {
      callDetector.removeListener('missedCall', handleMissedCall);
    };
  }, []);

  const loadEvents = async () => {
    const history = await storageService.getEventHistory();
    setEvents(history);
  };

  const processCall = async (phoneNumber, contactName) => {
    const settings = await storageService.getSettings();
    const rules = await storageService.getRules();
    const overrides = await storageService.getContactOverrides();
    
    const result = await ruleEngine.processCall(
      phoneNumber,
      contactName,
      rules,
      overrides,
      settings.defaultMessage
    );
    
    // Add to history
    await storageService.addEvent({
      type: 'missed_call',
      phoneNumber,
      contactName: contactName || phoneNumber,
      message: result.message,
      ruleUsed: result.ruleUsed,
      autoSent: settings.autoSendEnabled
    });
    
    // Auto-send if enabled
    if (settings.autoSendEnabled) {
      await whatsappService.simulateSend(phoneNumber, result.message);
    }
    
    loadEvents();
  };

  const handleSimulate = async () => {
    if (!testPhone) {
      Alert.alert('Error', 'Please enter a phone number');
      return;
    }
    
    const settings = await storageService.getSettings();
    const rules = await storageService.getRules();
    const overrides = await storageService.getContactOverrides();
    
    const result = await ruleEngine.processCall(
      testPhone,
      testName,
      rules,
      overrides,
      settings.defaultMessage
    );
    
    setPreviewData(result);
    setPreviewVisible(true);
  };

  const handleSendMessage = async () => {
    if (previewData) {
      await whatsappService.simulateSend(previewData.phoneNumber, previewData.message);
      
      await storageService.addEvent({
        type: 'manual_send',
        phoneNumber: previewData.phoneNumber,
        contactName: previewData.contactName,
        message: previewData.message,
        ruleUsed: previewData.ruleUsed,
        autoSent: false
      });
      
      loadEvents();
      setPreviewVisible(false);
      Alert.alert('Success', 'Message simulated!');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>📱 Smart Auto Apology</Text>
        
        {/* Test Controls */}
        <View style={styles.testSection}>
          <Text style={styles.sectionTitle}>🧪 Test Missed Call</Text>
          <TextInput
            style={styles.input}
            value={testPhone}
            onChangeText={setTestPhone}
            placeholder="Phone Number"
            keyboardType="phone-pad"
          />
          <TextInput
            style={styles.input}
            value={testName}
            onChangeText={setTestName}
            placeholder="Contact Name (optional)"
          />
          <TouchableOpacity style={styles.primaryButton} onPress={handleSimulate}>
            <Text style={styles.buttonText}>Simulate Missed Call</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Navigation */}
        <View style={styles.navSection}>
          <TouchableOpacity 
            style={styles.navButton} 
            onPress={() => navigation.navigate('Rules')}
          >
            <Text style={styles.navButtonText}>📋 Manage Rules</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navButton} 
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.navButtonText}>⚙️ Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Event History */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>📜 Recent Events</Text>
          {events.length === 0 ? (
            <Text style={styles.emptyText}>No events yet. Simulate a missed call to test!</Text>
          ) : (
            events.map((event, index) => (
              <View key={index} style={styles.eventCard}>
                <View style={styles.eventHeader}>
                  <Text style={styles.eventContact}>{event.contactName}</Text>
                  <Text style={styles.eventTime}>
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </Text>
                </View>
                <Text style={styles.eventMessage} numberOfLines={2}>{event.message}</Text>
                <Text style={styles.eventRule}>Rule: {event.ruleUsed}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <MessagePreviewModal
        visible={previewVisible}
        message={previewData?.message || ''}
        contactName={previewData?.contactName || ''}
        onClose={() => setPreviewVisible(false)}
        onSend={handleSendMessage}
      />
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  testSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  navSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  navButton: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 6,
    alignItems: 'center',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  historySection: {
    marginBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 14,
    padding: 20,
  },
  eventCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  eventContact: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  eventTime: {
    fontSize: 12,
    color: '#999',
  },
  eventMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  eventRule: {
    fontSize: 12,
    color: '#2196F3',
  },
});
