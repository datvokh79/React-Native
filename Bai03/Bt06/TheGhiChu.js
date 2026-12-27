import React, { useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  Animated,
  PanResponder,
  Alert,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { getMood, formatDate } from './DuLieuMau';
import { colors } from './GiaoDien';

export default function TheGhiChu({
  note,
  onEdit,
  onDelete,
  onImportant,
}) {
  const x = useRef(new Animated.Value(0)).current;
  const mood = getMood(note.mood);

  // Chỉ hiện nền thao tác khi vuốt
  const actionOpacity = x.interpolate({
    inputRange: [-65, -8, 0, 8, 65],
    outputRange: [1, 0, 0, 0, 1],
    extrapolate: 'clamp',
  });

  const starOpacity = x.interpolate({
    inputRange: [0, 10, 65],
    outputRange: [0, 0, 1],
    extrapolate: 'clamp',
  });

  const deleteOpacity = x.interpolate({
    inputRange: [-65, -10, 0],
    outputRange: [1, 0, 0],
    extrapolate: 'clamp',
  });

  const reset = () => {
    Animated.spring(x, {
      toValue: 0,
      useNativeDriver: true,
      friction: 7,
      tension: 80,
    }).start();
  };

  const confirmDelete = () => {
    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc muốn xóa ghi chú này?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => onDelete(note.id),
        },
      ]
    );
  };

  const pan = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) =>
      Math.abs(g.dx) > 12 &&
      Math.abs(g.dx) > Math.abs(g.dy) * 1.5,

    onPanResponderMove: (_, g) => {
      const distance = Math.max(
        -110,
        Math.min(110, g.dx)
      );

      x.setValue(distance);
    },

    onPanResponderRelease: (_, g) => {
      reset();

      if (g.dx < -65) {
        confirmDelete();
      } else if (g.dx > 65) {
        onImportant(note.id);
      }
    },

    onPanResponderTerminate: reset,
  });

  return (
    <View style={s.wrapper}>

      {/* Nền thao tác vuốt */}
      <Animated.View
        pointerEvents="none"
        style={[
          s.actions,
          { opacity: actionOpacity },
        ]}
      >
        <Animated.View
          style={[
            s.actionIcon,
            s.starAction,
            { opacity: starOpacity },
          ]}
        >
          <Ionicons
            name="star"
            size={24}
            color="#A46E23"
          />
        </Animated.View>

        <Animated.View
          style={[
            s.actionIcon,
            s.deleteAction,
            { opacity: deleteOpacity },
          ]}
        >
          <Ionicons
            name="trash-outline"
            size={24}
            color="#B64F69"
          />
        </Animated.View>
      </Animated.View>

      {/* Thẻ ghi chú chính */}
      <Animated.View
        {...pan.panHandlers}
        style={[
          s.card,
          {
            transform: [{ translateX: x }],
          },
        ]}
      >
        <Pressable
          onPress={() => onEdit(note)}
          style={s.cardBody}
        >
          <View style={s.top}>
            <View
              style={[
                s.face,
                { backgroundColor: mood.background },
              ]}
            >
              <Text style={s.faceText}>
                {mood.emoji}
              </Text>
            </View>

            <View style={s.info}>
              <Text
                style={s.title}
                numberOfLines={1}
              >
                {note.title}
              </Text>

              <Text
                style={s.meta}
                numberOfLines={1}
              >
                {formatDate(note.createdAt)}
                {' · '}
                {note.category}
              </Text>
            </View>

            {note.important && (
              <Ionicons
                name="star"
                size={20}
                color="#D99A38"
              />
            )}
          </View>

          <Text
            style={s.content}
            numberOfLines={2}
          >
            {note.content}
          </Text>

          <View style={s.bottom}>
            <Text style={s.moodLabel}>
              {mood.label}
            </Text>

            <Pressable
              onPress={confirmDelete}
              hitSlop={8}
              style={s.deleteButton}
            >
              <Ionicons
                name="trash-outline"
                size={18}
                color={colors.muted}
              />
            </Pressable>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  wrapper: {
    position: 'relative',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 12,
  },

  actions: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F4C2CE',
  },

  actionIcon: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },

  starAction: {
    left: 24,
  },

  deleteAction: {
    right: 24,
  },

  card: {
    backgroundColor: '#FFE8E2',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#FFF6EF',
    overflow: 'hidden',
  },

  cardBody: {
    padding: 15,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  face: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },

  faceText: {
    fontSize: 25,
  },

  info: {
    flex: 1,
  },

  title: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },

  meta: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 4,
  },

  content: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
    marginTop: 12,
  },

  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  moodLabel: {
    color: colors.muted,
    fontSize: 12,
  },

  deleteButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});