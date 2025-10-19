// Call Detector - Event emitter for missed calls (stub for demo)
import { EventEmitter } from 'events';

class CallDetector extends EventEmitter {
  constructor() {
    super();
    this.isListening = false;
  }

  // Start listening for missed calls
  startListening() {
    this.isListening = true;
    console.log('📞 Call detector started (demo mode)');
    return true;
  }

  // Stop listening
  stopListening() {
    this.isListening = false;
    console.log('📞 Call detector stopped');
    return true;
  }

  // Simulate a missed call (for testing)
  simulateMissedCall(phoneNumber, contactName = null) {
    if (this.isListening) {
      this.emit('missedCall', {
        phoneNumber,
        contactName,
        timestamp: new Date().toISOString()
      });
      console.log(`📞 Simulated missed call from ${contactName || phoneNumber}`);
      return true;
    }
    return false;
  }

  // Check if detector is active
  isActive() {
    return this.isListening;
  }
}

export default new CallDetector();
