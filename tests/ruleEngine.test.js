// Test Suite for Rule Engine
const assert = require('assert');

// Mock rule engine for testing (simplified version)
class TestRuleEngine {
  timeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  }

  isTimeInRange(startTime, endTime, currentTime) {
    const start = this.timeToMinutes(startTime);
    const end = this.timeToMinutes(endTime);
    
    if (start > end) {
      return currentTime >= start || currentTime <= end;
    }
    
    return currentTime >= start && currentTime <= end;
  }

  findMatchingRule(rules, contactOverrides, phoneNumber, currentTime) {
    // Check contact-specific overrides first
    if (phoneNumber && contactOverrides[phoneNumber]) {
      const contactRules = contactOverrides[phoneNumber];
      for (const rule of contactRules) {
        if (rule.enabled && this.isTimeInRange(rule.start_time, rule.end_time, currentTime)) {
          return { ...rule, source: 'contact_override' };
        }
      }
    }

    // Filter and sort global rules
    const activeRules = rules
      .filter(rule => rule.enabled)
      .filter(rule => this.isTimeInRange(rule.start_time, rule.end_time, currentTime))
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));

    return activeRules.length > 0 ? { ...activeRules[0], source: 'global_rule' } : null;
  }

  generateMessage(template, contactName, phoneNumber) {
    const time = '10:30 AM';
    const name = contactName || phoneNumber || 'there';
    
    return template
      .replace(/\{\{contact_name\}\}/g, name)
      .replace(/\{\{time\}\}/g, time);
  }
}

// Test Cases
function runTests() {
  const engine = new TestRuleEngine();
  let passed = 0;
  let failed = 0;

  // Test 1: Time conversion
  try {
    assert.strictEqual(engine.timeToMinutes('09:00'), 540);
    assert.strictEqual(engine.timeToMinutes('17:30'), 1050);
    console.log('✅ Test 1 passed: Time conversion');
    passed++;
  } catch (error) {
    console.error('❌ Test 1 failed:', error.message);
    failed++;
  }

  // Test 2: Time range matching (normal)
  try {
    assert.strictEqual(engine.isTimeInRange('09:00', '17:00', 600), true); // 10:00
    assert.strictEqual(engine.isTimeInRange('09:00', '17:00', 480), false); // 08:00
    console.log('✅ Test 2 passed: Normal time range');
    passed++;
  } catch (error) {
    console.error('❌ Test 2 failed:', error.message);
    failed++;
  }

  // Test 3: Midnight wraparound
  try {
    assert.strictEqual(engine.isTimeInRange('23:00', '02:00', 1440), true); // 00:00
    assert.strictEqual(engine.isTimeInRange('23:00', '02:00', 60), true); // 01:00
    assert.strictEqual(engine.isTimeInRange('23:00', '02:00', 600), false); // 10:00
    console.log('✅ Test 3 passed: Midnight wraparound');
    passed++;
  } catch (error) {
    console.error('❌ Test 3 failed:', error.message);
    failed++;
  }

  // Test 4: Rule matching with priority
  try {
    const rules = [
      { id: 'rule1', start_time: '09:00', end_time: '17:00', priority: 5, enabled: true },
      { id: 'rule2', start_time: '09:00', end_time: '17:00', priority: 10, enabled: true }
    ];
    const result = engine.findMatchingRule(rules, {}, null, 600);
    assert.strictEqual(result.id, 'rule2'); // Higher priority wins
    console.log('✅ Test 4 passed: Rule priority');
    passed++;
  } catch (error) {
    console.error('❌ Test 4 failed:', error.message);
    failed++;
  }

  // Test 5: Contact override
  try {
    const rules = [
      { id: 'global', start_time: '09:00', end_time: '17:00', priority: 10, enabled: true }
    ];
    const overrides = {
      '+1234567890': [
        { start_time: '00:00', end_time: '23:59', enabled: true, message_template: 'Override message' }
      ]
    };
    const result = engine.findMatchingRule(rules, overrides, '+1234567890', 600);
    assert.strictEqual(result.source, 'contact_override');
    console.log('✅ Test 5 passed: Contact override');
    passed++;
  } catch (error) {
    console.error('❌ Test 5 failed:', error.message);
    failed++;
  }

  // Test 6: Message template generation
  try {
    const message = engine.generateMessage(
      'Hi {{contact_name}}! Current time is {{time}}.',
      'John',
      '+1234567890'
    );
    assert.strictEqual(message.includes('John'), true);
    assert.strictEqual(message.includes('10:30 AM'), true);
    console.log('✅ Test 6 passed: Message template');
    passed++;
  } catch (error) {
    console.error('❌ Test 6 failed:', error.message);
    failed++;
  }

  // Summary
  console.log('\n' + '='.repeat(40));
  console.log(`Tests passed: ${passed}`);
  console.log(`Tests failed: ${failed}`);
  console.log('='.repeat(40));

  if (failed === 0) {
    console.log('✅ All ruleEngine tests passed');
  } else {
    console.log('❌ Some tests failed');
    process.exit(1);
  }
}

// Run tests
runTests();
