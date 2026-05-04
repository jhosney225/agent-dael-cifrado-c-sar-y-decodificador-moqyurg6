```javascript
// Caesar Cipher - Encryptor and Decryptor
// Usage: node index.js

class CaesarCipher {
  constructor(shift = 3) {
    this.shift = shift;
  }

  encrypt(text) {
    return this.transformText(text, this.shift);
  }

  decrypt(text) {
    return this.transformText(text, -this.shift);
  }

  transformText(text, shift) {
    let result = '';

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const charCode = char.charCodeAt(0);

      // Handle uppercase letters (A-Z: 65-90)
      if (charCode >= 65 && charCode <= 90) {
        const newCharCode = ((charCode - 65 + shift) % 26 + 26) % 26 + 65;
        result += String.fromCharCode(newCharCode);
      }
      // Handle lowercase letters (a-z: 97-122)
      else if (charCode >= 97 && charCode <= 122) {
        const newCharCode = ((charCode - 97 + shift) % 26 + 26) % 26 + 97;
        result += String.fromCharCode(newCharCode);
      }
      // Keep non-alphabetic characters unchanged
      else {
        result += char;
      }
    }

    return result;
  }

  bruteForce(text) {
    const results = {};

    for (let shift = 0; shift < 26; shift++) {
      this.shift = shift;
      results[shift] = this.decrypt(text);
    }

    return results;
  }
}

// Interactive menu system
function displayMenu() {
  console.log('\n========== CAESAR CIPHER ==========');
  console.log('1. Encrypt text');
  console.log('2. Decrypt text');
  console.log('3. Brute force attack');
  console.log('4. Demo mode (show examples)');
  console.log('5. Exit');
  console.log('===================================\n');
}

function demoMode() {
  console.log('\n========== DEMO MODE ==========');

  const cipher = new CaesarCipher(3);

  // Example 1: Basic encryption
  const text1 = 'Hello World';
  const encrypted1 = cipher.encrypt(text1);
  const decrypted1 = cipher.decrypt(encrypted1);

  console.log(`\nExample 1 (Shift: 3):`);
  console.log(`Original:   "${text1}"`);
  console.log(`Encrypted:  "${encrypted1}"`);
  console.log(`Decrypted:  "${decrypted1}"`);

  // Example 2: Different shift value
  const cipher2 = new CaesarCipher(7);
  const text2 = 'The quick brown fox jumps';
  const encrypted2 = cipher2.encrypt(text2);
  const decrypted2 = cipher2.decrypt(encrypted2);

  console.log(`\nExample 2 (Shift: 7):`);
  console.log(`Original:   "${text2}"`);
  console.log(`Encrypted:  "${encrypted2}"`);
  console.log(`Decrypted:  "${decrypted2}"`);

  // Example 3: With numbers and special characters
  const text3 = 'Secret Message 123!';
  const encrypted3 = cipher.encrypt(text3);
  const decrypted3 = cipher.decrypt(encrypted3);

  console.log(`\nExample 3 (With numbers and special chars, Shift: 3):`);
  console.log(`Original:   "${text3}"`);
  console.log(`Encrypted:  "${encrypted3}"`);
  console.log(`Decrypted:  "${decrypted3}"`);

  // Example 4: Brute force
  const encryptedText = 'Khoor Zruog';
  console.log(`\nExample 4 (Brute force on "${encryptedText}"):`);
  const cipher3 = new CaesarCipher(0);
  const bruteResults = cipher3.bruteForce(encryptedText);

  for (let shift = 0; shift < 5; shift++) {
    console.log(`Shift ${shift}: "${bruteResults[shift]}"`);
  }
  console.log('...');
  for (let shift = 23; shift < 26; shift++) {
    console.log(`Shift ${shift}: "${bruteResults[shift]}"`);
  }

  console.log('\n================================\n');
}

// Main execution with predefined test cases
async function main() {
  console.log('\n╔══════════════════════════════════╗');
  console.log('║   CAESAR CIPHER IMPLEMENTATION   ║');
  console.log('╚══════════════════════════════════╝\n');

  // Test Case 1: Basic Encryption/Decryption
  console.log('--- Test Case 1: Basic Functionality ---');
  const cipher1 = new CaesarCipher(5);
  const testText1 = 'JavaScript';
  const encrypted1 = cipher1.encrypt(testText1);
  const decrypted1 = cipher1.decrypt(encrypted1);

  console.log(`Shift Value: 5`);
  console.log(`Original Text: "${testText1}"`);
  console.log(`Encrypted Text: "${encrypted1}"`);
  console.log(`Decrypted Text: "${decrypted1}"`);
  console.log(`Match: ${testText1 === decrypted1 ? '✓ PASS' : '✗ FAIL'}\n`);

  // Test Case 2: Different Shift Values
  console.log('--- Test Case 2: Multiple Shift Values ---');
  const testText2 = 'Coding';
  for