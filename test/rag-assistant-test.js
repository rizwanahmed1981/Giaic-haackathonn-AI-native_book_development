// Test file for RAG Assistant functionality
const fs = require('fs');
const path = require('path');

console.log('Testing RAG Assistant Implementation...\n');

// Test 1: Check if required files exist
const requiredFiles = [
  'src/components/RagAssistant.jsx',
  'src/components/RagAssistant.css',
  'api/rag-server.js',
  'package.json',
  'docs/RAG-Assistant-Implementation.md'
];

console.log('1. Checking required files:');
let allFilesExist = true;

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  const exists = fs.existsSync(filePath);
  console.log(`   ${exists ? '✓' : '✗'} ${file}`);
  if (!exists) allFilesExist = false;
});

if (allFilesExist) {
  console.log('   ✓ All required files exist\n');
} else {
  console.log('   ✗ Some required files are missing\n');
  process.exit(1);
}

// Test 2: Validate component structure
console.log('2. Validating component structure:');
try {
  const componentContent = fs.readFileSync(path.join(__dirname, '..', 'src/components/RagAssistant.jsx'), 'utf8');

  const checks = [
    { name: 'React import', check: componentContent.includes('import React') },
    { name: 'useState hook', check: componentContent.includes('useState') },
    { name: 'CSS import', check: componentContent.includes('./RagAssistant.css') },
    { name: 'Chat window structure', check: componentContent.includes('chat-window') },
    { name: 'Floating button', check: componentContent.includes('floating-button') },
    { name: 'Message handling', check: componentContent.includes('handleSendMessage') },
    { name: 'Quick actions', check: componentContent.includes('quick-actions') }
  ];

  let allChecksPassed = true;
  checks.forEach(check => {
    console.log(`   ${check.check ? '✓' : '✗'} ${check.name}`);
    if (!check.check) allChecksPassed = false;
  });

  if (allChecksPassed) {
    console.log('   ✓ Component structure is valid\n');
  } else {
    console.log('   ✗ Some component structure checks failed\n');
  }
} catch (error) {
  console.log('   ✗ Failed to read component file:', error.message);
}

// Test 3: Validate API structure
console.log('3. Validating API structure:');
try {
  const apiContent = fs.readFileSync(path.join(__dirname, '..', 'api/rag-server.js'), 'utf8');

  const apiChecks = [
    { name: 'Express import', check: apiContent.includes('import express') },
    { name: 'CORS middleware', check: apiContent.includes('cors') },
    { name: 'POST /api/rag/ask endpoint', check: apiContent.includes('POST /api/rag/ask') },
    { name: 'GET /api/rag/search endpoint', check: apiContent.includes('GET /api/rag/search') },
    { name: 'User profile endpoints', check: apiContent.includes('/api/user/') },
    { name: 'Health check endpoint', check: apiContent.includes('/health') },
    { name: 'Mock data initialization', check: apiContent.includes('mockChapters') },
    { name: 'UUID import', check: apiContent.includes('uuid') }
  ];

  let allApiChecksPassed = true;
  apiChecks.forEach(check => {
    console.log(`   ${check.check ? '✓' : '✗'} ${check.name}`);
    if (!check.check) allApiChecksPassed = false;
  });

  if (allApiChecksPassed) {
    console.log('   ✓ API structure is valid\n');
  } else {
    console.log('   ✗ Some API structure checks failed\n');
  }
} catch (error) {
  console.log('   ✗ Failed to read API file:', error.message);
}

// Test 4: Validate package.json
console.log('4. Validating package.json:');
try {
  const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));

  const packageChecks = [
    { name: 'Name field', check: packageJson.name },
    { name: 'Version field', check: packageJson.version },
    { name: 'Dependencies', check: packageJson.dependencies },
    { name: 'Scripts', check: packageJson.scripts },
    { name: 'Main entry point', check: packageJson.main }
  ];

  let allPackageChecksPassed = true;
  packageChecks.forEach(check => {
    console.log(`   ${check.check ? '✓' : '✗'} ${check.name}`);
    if (!check.check) allPackageChecksPassed = false;
  });

  if (allPackageChecksPassed) {
    console.log('   ✓ Package.json structure is valid\n');
  } else {
    console.log('   ✗ Some package.json structure checks failed\n');
  }
} catch (error) {
  console.log('   ✗ Failed to parse package.json:', error.message);
}

console.log('RAG Assistant implementation test completed.');