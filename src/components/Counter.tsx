import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-1 items-center justify-center bg-gray-50">
      <View className="items-center space-y-8">
        <Text className="text-gray-500 text-lg font-medium uppercase tracking-wider">
          Counter
        </Text>
        
        <Text className="text-8xl font-bold text-gray-800">
          {count}
        </Text>
        
        <TouchableOpacity
          onPress={() => setCount(count + 1)}
          className="bg-blue-500 active:bg-blue-600 px-8 py-4 rounded-full shadow-lg"
          activeOpacity={0.8}
        >
          <Text className="text-white text-xl font-semibold">
            Increment
          </Text>
        </TouchableOpacity>
        
        {count > 0 && (
          <TouchableOpacity
            onPress={() => setCount(0)}
            className="bg-gray-300 active:bg-gray-400 px-6 py-3 rounded-full mt-4"
            activeOpacity={0.8}
          >
            <Text className="text-gray-700 text-lg font-medium">
              Reset
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
