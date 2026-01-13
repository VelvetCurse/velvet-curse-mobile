import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';

interface Props {
  onPress: () => void;
  loading?: boolean;
}

export const GothicLoginButton = ({ onPress, loading }: Props) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={onPress}
      disabled={loading}
    >
      <View style={styles.innerBorder}>
        <Text style={styles.text}>
          {loading ? 'INVOCANDO...' : 'ENTRAR COM GOOGLE'}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#000',
    padding: 2,
    borderWidth: 1,
    borderColor: '#4A0000', // Bordô gótico
    width: 250,
    elevation: 5,
  },
  innerBorder: {
    borderWidth: 1,
    borderColor: '#2a0000',
    paddingVertical: 12,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
    backgroundColor: '#1a0000',
  },
  text: {
    color: '#D4AF37', // Dourado envelhecido
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
    fontFamily: 'serif',
  },
});
