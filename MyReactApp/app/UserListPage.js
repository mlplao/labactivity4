import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import axios from 'axios';

const UserListPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
   axios.get('http://127.0.0.1:8000/api/users/') // Update with your actual backend URL
      .then(response => setUsers(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <View>
      <Text>User List</Text>
      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.firstname} {item.lastname}</Text>
            <Text>{item.email}</Text>
            <Text>{item.gender}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default UserListPage;