import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';
import axios from 'axios';
import { useRouter } from 'expo-router';

export default function Register() {
  const [form, setForm] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    gender: '',
  });

  const router = useRouter();

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    axios.post('http://192.168.254.108:8000/api/users/', form)
      .then(response => {
        Alert.alert('Registered!');
        router.push('/review');
      })
      .catch(error => {
        Alert.alert('Error: ' + error.message);
      });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Register</Text>
      <TextInput
        placeholder="First Name"
        value={form.firstname}
        onChangeText={val => handleChange('firstname', val)}
        style={{ marginBottom: 8, borderBottomWidth: 1 }}
      />
      <TextInput
        placeholder="Last Name"
        value={form.lastname}
        onChangeText={val => handleChange('lastname', val)}
        style={{ marginBottom: 8, borderBottomWidth: 1 }}
      />
      <TextInput
        placeholder="Email"
        value={form.email}
        onChangeText={val => handleChange('email', val)}
        style={{ marginBottom: 8, borderBottomWidth: 1 }}
      />
      <TextInput
        placeholder="Password"
        value={form.password}
        secureTextEntry
        onChangeText={val => handleChange('password', val)}
        style={{ marginBottom: 8, borderBottomWidth: 1 }}
      />
      <TextInput
        placeholder="Gender"
        value={form.gender}
        onChangeText={val => handleChange('gender', val)}
        style={{ marginBottom: 8, borderBottomWidth: 1 }}
      />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}