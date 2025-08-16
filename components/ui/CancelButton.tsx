import { router } from 'expo-router';
import React from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function CancelButton(props: TouchableOpacityProps & { onCancel?: () => void }) {
  const { className, onCancel, ...rest } = props;
  return (
    <TouchableOpacity className={`border rounded-full p-3 border-gray-200 ${className}`} onPress={onCancel} {...rest}>
      <Feather name="x" size={25} color="#000" />
    </TouchableOpacity>
  );
}
