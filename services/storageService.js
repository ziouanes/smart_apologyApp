// Storage Service - Simple in-memory storage with AsyncStorage-ready structure
class StorageService {
  constructor() {
    this.data = {
      rules: [],
      settings: {
        autoSendEnabled: true,
        defaultMessage: "Sorry I missed your call! I'll get back to you soon."
      },
      contactOverrides: {},
      eventHistory: []
    };
  }

  async getRules() {
    return [...this.data.rules];
  }

  async saveRule(rule) {
    const index = this.data.rules.findIndex(r => r.id === rule.id);
    if (index >= 0) {
      this.data.rules[index] = rule;
    } else {
      this.data.rules.push(rule);
    }
    return rule;
  }

  async deleteRule(ruleId) {
    this.data.rules = this.data.rules.filter(r => r.id !== ruleId);
    return true;
  }

  async getSettings() {
    return { ...this.data.settings };
  }

  async saveSettings(settings) {
    this.data.settings = { ...this.data.settings, ...settings };
    return this.data.settings;
  }

  async getContactOverrides() {
    return { ...this.data.contactOverrides };
  }

  async saveContactOverride(contact, rules) {
    this.data.contactOverrides[contact] = rules;
    return true;
  }

  async getEventHistory() {
    return [...this.data.eventHistory];
  }

  async addEvent(event) {
    this.data.eventHistory.unshift({
      ...event,
      timestamp: new Date().toISOString()
    });
    // Keep only last 50 events
    if (this.data.eventHistory.length > 50) {
      this.data.eventHistory = this.data.eventHistory.slice(0, 50);
    }
    return event;
  }
}

export default new StorageService();
