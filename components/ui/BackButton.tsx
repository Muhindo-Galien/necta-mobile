import { router } from 'expo-router';
import React from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function BackButton(props: TouchableOpacityProps & { onBack?: () => void }) {
  const { className, onBack, ...rest } = props;
  return (
    <TouchableOpacity className={`border rounded-full p-3 border-gray-200  ${className}`} onPress={onBack} {...rest}>
      <Feather name="arrow-left" size={25} color="#000" />
    </TouchableOpacity>
  );
}
