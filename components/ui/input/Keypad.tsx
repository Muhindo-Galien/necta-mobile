import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';

interface KeypadProps {
  onKeyPress: (key: string) => void;
  style?: ViewStyle;
}

const rows = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['', '0', 'del']
];

const Keypad: React.FC<KeypadProps> = ({ onKeyPress, style }) => {
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const handlePressIn = (key: string) => {
    if (key) setPressedKey(key);
  };

  const handlePressOut = () => {
    setPressedKey(null);
  };

  const handlePress = (key: string) => {
    if (key) onKeyPress(key);
  };

  return (
    <View style={[styles.container, style]}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key, idx) => (
            <TouchableOpacity
              key={idx}
              style={[
                styles.key,
                key === '' ? styles.emptyKey : undefined,
                pressedKey === key ? styles.keyPressed : undefined
              ]}
              onPress={() => handlePress(key)}
              onPressIn={() => handlePressIn(key)}
              onPressOut={handlePressOut}
              disabled={key === ''}
              activeOpacity={1}>
              {key === 'del' ? (
                <View style={styles.xIconContainer}>
                  <FontAwesome6 name="delete-left" size={24} color="#1E293B" />
                </View>
              ) : (
                <Text style={[styles.keyText, pressedKey === key ? styles.pressedText : undefined]}>{key}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignSelf: 'center'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10
  },
  key: {
    height: 70,
    width: 70,
    backgroundColor: '#F1F5F9',
    shadowColor: '#0d0d0d73',
    borderWidth: 1,
    borderColor: '#EBEBEB',
    borderRadius: 1000,
    elevation: 2,
    marginHorizontal: 10,
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  keyPressed: {
    backgroundColor: '#d3d3d370'
  },
  keyText: {
    fontSize: 26,
    color: '#0CA47A',
    fontWeight: '400'
  },
  pressedText: {
    color: 'white'
  },

  xIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%'
  },
  xIcon: {
    fontSize: 20,
    color: '#23272f'
  },
  emptyKey: {
    backgroundColor: 'transparent',
    borderWidth: 0
  }
});

export default Keypad;
