import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Review() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>Registration Complete!</Text>
      <Text style={{ marginBottom: 20 }}>Thank you for registering.</Text>
      <Button
        title="Go Home"
        onPress={() => router.push('/')}
      />
      <Button
        title="Register Another"
        onPress={() => router.push('/register')}
      />
    </View>
  );
}