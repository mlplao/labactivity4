import React from 'react';
import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Welcome to the Dashboard!</Text>
      <Button
        title="Go to Register"
        onPress={() => router.push('/')}
      />
    </View>
  );
}