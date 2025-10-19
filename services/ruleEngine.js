// Rule Engine - Smart time-based rule matching
class RuleEngine {
  // Convert time string (HH:MM) to minutes since midnight
  timeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  }

  // Get current day abbreviation (Mon, Tue, etc.)
  getCurrentDay() {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[new Date().getDay()];
  }

  // Get current time in minutes since midnight
  getCurrentTimeInMinutes() {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  }

  // Check if current time falls within rule's time range
  isTimeInRange(startTime, endTime, currentTime) {
    const start = this.timeToMinutes(startTime);
    const end = this.timeToMinutes(endTime);
    
    // Handle midnight wraparound (e.g., 23:00-02:00)
    if (start > end) {
      return currentTime >= start || currentTime <= end;
    }
    
    return currentTime >= start && currentTime <= end;
  }

  // Check if rule applies to current day
  isDayMatch(rule) {
    if (!rule.days || rule.days.length === 0) return true;
    return rule.days.includes(this.getCurrentDay());
  }

  // Find matching rule for current time and contact
  findMatchingRule(rules, contactOverrides, phoneNumber) {
    const currentTime = this.getCurrentTimeInMinutes();
    
    // Check contact-specific overrides first
    if (phoneNumber && contactOverrides[phoneNumber]) {
      const contactRules = contactOverrides[phoneNumber];
      for (const rule of contactRules) {
        if (rule.enabled && this.isTimeInRange(rule.start_time, rule.end_time, currentTime)) {
          return { ...rule, source: 'contact_override', contact: phoneNumber };
        }
      }
    }

    // Filter and sort global rules
    const activeRules = rules
      .filter(rule => rule.enabled && this.isDayMatch(rule))
      .filter(rule => this.isTimeInRange(rule.start_time, rule.end_time, currentTime))
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));

    return activeRules.length > 0 ? { ...activeRules[0], source: 'global_rule' } : null;
  }

  // Generate message from template with placeholders
  generateMessage(template, contactName, phoneNumber) {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const name = contactName || phoneNumber || 'there';
    
    return template
      .replace(/\{\{contact_name\}\}/g, name)
      .replace(/\{\{time\}\}/g, time);
  }

  // Main processing function for missed call
  async processCall(phoneNumber, contactName, rules, contactOverrides, defaultMessage) {
    const matchedRule = this.findMatchingRule(rules, contactOverrides, phoneNumber);
    
    let message;
    let ruleUsed;

    if (matchedRule) {
      message = this.generateMessage(matchedRule.message_template, contactName, phoneNumber);
      ruleUsed = matchedRule.id || 'contact_override';
    } else {
      message = this.generateMessage(defaultMessage, contactName, phoneNumber);
      ruleUsed = 'default';
    }

    return {
      phoneNumber,
      contactName: contactName || phoneNumber,
      message,
      ruleUsed,
      matchedRule
    };
  }
}

export default new RuleEngine();
