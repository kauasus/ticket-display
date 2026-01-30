import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';

export default function TicketBoard({ current }) {
  return (
    <View style={styles.container}>
      <Text style={styles.code}>{current.code}</Text>
      <Text style={styles.desk}>{current.desk}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    paddingVertical: 40,
    paddingHorizontal: 60,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    minWidth: 320,
  },
  code: {
    fontSize: fonts.size.large,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    letterSpacing: 8,
  },
  desk: {
    marginTop: 16,
    fontSize: fonts.size.medium,
    fontWeight: fonts.weight.bold,
    color: colors.textDark,
  },
});