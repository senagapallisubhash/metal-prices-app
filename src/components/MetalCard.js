import { View, Text, TouchableOpacity } from 'react-native';

export default function MetalCard({ metal, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{
        padding: 15,
        margin: 10,
        borderWidth: 1,
        borderRadius: 10
      }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
          {metal.name}
        </Text>

        <Text>Price: ₹{metal.price}</Text>
        <Text>Updated: {metal.time}</Text>
      </View>
    </TouchableOpacity>
  );
}