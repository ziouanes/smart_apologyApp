// Test Runner - Execute all tests
const { execSync } = require('child_process');
const path = require('path');

console.log('🧪 Running Smart Apology App Tests\n');

try {
  // Run rule engine tests
  console.log('Running ruleEngine tests...\n');
  execSync('node tests/ruleEngine.test.js', { 
    stdio: 'inherit',
    cwd: path.join(__dirname, '..')
  });
  
  console.log('\n✅ All tests completed successfully!');
} catch (error) {
  console.error('\n❌ Tests failed!');
  process.exit(1);
}
