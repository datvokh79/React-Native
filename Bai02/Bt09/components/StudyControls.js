
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function StudyControls({
  onPrevious,
  onNext,
  onRemember,
  onReview,
  isRemembered,
  isReview,
  isFirst,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.statusRow}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            styles.rememberButton,
            isRemembered && styles.activeRemember,
          ]}
          onPress={onRemember}
        >
          <Text style={styles.statusIcon}>✓</Text>
          <Text style={styles.statusText}>Đã nhớ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusButton,
            styles.reviewButton,
            isReview && styles.activeReview,
          ]}
          onPress={onReview}
        >
          <Text style={styles.statusIcon}>↻</Text>
          <Text style={styles.statusText}>Cần ôn tập</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navigationRow}>
        <TouchableOpacity
          onPress={onPrevious}
          disabled={isFirst}
          style={[styles.previous, isFirst && styles.disabled]}
        >
          <Text style={styles.previousText}>‹  Quay lại</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onNext}
          style={styles.next}
        >
          <Text style={styles.nextText}>Tiếp theo  ›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 7,
  },
  rememberButton: {
    backgroundColor: '#E2F6EA',
  },
  reviewButton: {
    backgroundColor: '#FFE8ED',
  },
  activeRemember: {
    borderWidth: 2,
    borderColor: '#86CDA8',
  },
  activeReview: {
    borderWidth: 2,
    borderColor: '#EF91A6',
  },
  statusIcon: {
    fontSize: 18,
    fontWeight: '900',
    color: '#51466F',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#51466F',
  },
  navigationRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },
  previous: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5DEF3',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  previousText: {
    color: '#7761AD',
    fontWeight: '800',
  },
  next: {
    flex: 1.4,
    backgroundColor: '#BCA5EC',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  nextText: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  disabled: {
    opacity: 0.35,
  },
});
