import React from 'react';
import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Review() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Review Registration</Text>
      <Text>Your registration was successful!</Text>
      <Button
        title="Go to Dashboard"
        onPress={() => router.push('/dashboard')}
      />
      <Button
        title="Go back to Register"
        onPress={() => router.push('/')}
      />
    </View>
  );
}