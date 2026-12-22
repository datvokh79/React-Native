
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResultSummary({ total, remembered, review }) {
  return (
    <View style={styles.container}>
      <Text style={styles.trophy}>🏆</Text>
      <Text style={styles.title}>Hoàn thành rồi!</Text>
      <Text style={styles.subtitle}>
        Bạn đã hoàn thành bộ từ vựng này.
      </Text>

      <View style={styles.resultRow}>
        <View style={styles.resultCard}>
          <Text style={styles.number}>{total}</Text>
          <Text style={styles.label}>Tổng số thẻ</Text>
        </View>

        <View style={[styles.resultCard, styles.green]}>
          <Text style={styles.number}>{remembered}</Text>
          <Text style={styles.label}>Đã nhớ</Text>
        </View>

        <View style={[styles.resultCard, styles.pink]}>
          <Text style={styles.number}>{review}</Text>
          <Text style={styles.label}>Ôn tập</Text>
        </View>
      </View>

      <Text style={styles.message}>
        Mỗi từ mới là một bước tiến nhỏ. Cố gắng nhé!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 22,
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
  },
  trophy: {
    fontSize: 75,
    marginBottom: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#51466F',
  },
  subtitle: {
    color: '#89859B',
    textAlign: 'center',
    marginTop: 8,
  },
  resultRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 25,
    width: '100%',
  },
  resultCard: {
    flex: 1,
    backgroundColor: '#EAE2FF',
    paddingVertical: 18,
    borderRadius: 17,
    alignItems: 'center',
  },
  green: {
    backgroundColor: '#E2F6EA',
  },
  pink: {
    backgroundColor: '#FFE8ED',
  },
  number: {
    fontSize: 25,
    fontWeight: '900',
    color: '#51466F',
  },
  label: {
    color: '#89859B',
    fontSize: 10,
    marginTop: 7,
    textAlign: 'center',
  },
  message: {
    marginTop: 25,
    color: '#89859B',
    textAlign: 'center',
    fontSize: 12,
  },
});
