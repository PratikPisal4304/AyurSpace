import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { GlobalStyles } from '@/constants/Theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export function Card({ children, style, ...props }: CardProps) {
  return (
    <View style={[GlobalStyles.card, style]} {...props}>
      {children}
    </View>
  );
}
