import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function VerificationScreen() {
  const [code, setCode] = useState('');

  const handleVerify = () => {  
    console.log('Code entered:', code);
  };

  return (
    <View style={styles.container}>
     <View style={styles.header}>
        <Image 
            source={require('../assets/logo.png')}
          style={{ marginTop: 20, marginBottom: 50, width:230, height:103, top:50, left:65 }}
          resizeMode="contain"
            />
        <Text style={styles.title}>Verification</Text>
      </View>
      <Text style={styles.instruction}>
        Enter the 6-digit code we sent to {'\n'}
        <Text style={styles.boldText}>**mar@letsnas.com**</Text> or <Text style={styles.boldText}>(***) ***890</Text>
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Verification Code</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          maxLength={6}
          placeholder="Enter 6-digit code"
          value={code}
          onChangeText={setCode}
        />
      </View>
      <TouchableOpacity onPress={() => console.log('Resend code')}>
        <Text style={styles.resendText}>Send a New Code</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
        <Text style={styles.verifyText}>Verify</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FBFD',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 80,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 40,
    paddingHorizontal: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 30,
  },
  logo: {
    width: 100,
    height: 40,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  instruction: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    lineHeight: 20,
  },
  boldText: {
    fontWeight: '700',
    color: '#000',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    color: '#666',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#999',
    fontSize: 16,
    paddingVertical: 8,
    color: '#000',
  },
  resendText: {
    color: '#4A90E2',
    fontWeight: '600',
    marginBottom: 40,
  },
  verifyButton: {
    backgroundColor: '#4BD37B',
    paddingVertical: 14,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  verifyText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
