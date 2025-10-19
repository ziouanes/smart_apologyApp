// WhatsApp Service - Message sending integration (stub for demo)
import { Linking, Platform } from 'react-native';

class WhatsAppService {
  // Format phone number for WhatsApp (remove + and spaces)
  formatPhoneNumber(phoneNumber) {
    return phoneNumber.replace(/[\s\+\-\(\)]/g, '');
  }

  // Open WhatsApp with pre-filled message
  async sendMessage(phoneNumber, message) {
    try {
      const formattedNumber = this.formatPhoneNumber(phoneNumber);
      const encodedMessage = encodeURIComponent(message);
      
      // WhatsApp URL scheme
      const url = `whatsapp://send?phone=${formattedNumber}&text=${encodedMessage}`;
      
      // Check if WhatsApp is available
      const canOpen = await Linking.canOpenURL(url);
      
      if (canOpen) {
        await Linking.openURL(url);
        console.log('✅ WhatsApp opened successfully');
        return { success: true, method: 'whatsapp' };
      } else {
        // Fallback to web WhatsApp
        const webUrl = `https://wa.me/${formattedNumber}?text=${encodedMessage}`;
        await Linking.openURL(webUrl);
        console.log('✅ WhatsApp Web opened');
        return { success: true, method: 'whatsapp_web' };
      }
    } catch (error) {
      console.error('❌ Failed to open WhatsApp:', error);
      return { success: false, error: error.message };
    }
  }

  // Simulate message sending (for demo without WhatsApp)
  async simulateSend(phoneNumber, message) {
    console.log(`📱 [DEMO] Sending to ${phoneNumber}:`);
    console.log(`💬 Message: ${message}`);
    return { success: true, method: 'simulated', phoneNumber, message };
  }
}

export default new WhatsAppService();
