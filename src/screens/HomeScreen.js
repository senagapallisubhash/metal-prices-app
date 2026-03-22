import { View, FlatList, ActivityIndicator, Text } from 'react-native';
import { useState, useEffect } from 'react';
import MetalCard from '../components/MetalCard';
import { metals } from '../services/api';

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setData(metals);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.name}
      renderItem={({ item }) => (
        <MetalCard
          metal={item}
          onPress={() => navigation.navigate("Details", { item })}
        />
      )}
    />
  );
}