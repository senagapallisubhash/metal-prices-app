import { View, Text } from 'react-native';

export default function DetailsScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
        {item.name}
      </Text>

      <Text>Price: ₹{item.price}</Text>
      <Text>Open: ₹{item.open}</Text>
      <Text>Close: ₹{item.close}</Text>
      <Text>Time: {item.time}</Text>
    </View>
  );
}