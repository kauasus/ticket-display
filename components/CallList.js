import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import colors from '../theme/colors';
import fonts from '../theme/fonts';

export default function CallList({ calls = [] }) {
  return (
    <FlatList
      data={calls}
      keyExtractor={(_, index) => String(index)}
      style={styles.list}
      contentContainerStyle={calls.length === 0 && styles.emptyContainer}
      ListEmptyComponent={<Text style={styles.emptyText}>Nenhuma chamada recente</Text>}
      renderItem={({ item, index }) => (
        <View style={styles.item}>
          <Text style={styles.index}>{index === 0 ? 'Última' : index}</Text>
          <Text style={styles.callText}>{item.code} - {item.desk}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textLight,
    fontSize: fonts.size.small,
    fontStyle: 'italic',
  },
  item: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.textLight,
    alignItems: 'center',
  },
  index: {
    width: 60,
    fontWeight: fonts.weight.bold,
    fontSize: fonts.size.small,
    color: colors.primary,
  },
  callText: {
    fontSize: fonts.size.small,
    color: colors.textDark,
    fontWeight: fonts.weight.bold,
  },
});