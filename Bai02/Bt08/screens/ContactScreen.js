
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Alert,
} from 'react-native';

import colors from '../styles/colors';
import TravelHeader from '../components/TravelHeader';

export default function ContactScreen({ navigation }) {
  const openEmail = async () => {
    const email = 'tiendat@example.com';

    try {
      await Linking.openURL(`mailto:${email}?subject=Gop%20y%20WONDER%20ISLAND`);
    } catch (error) {
      Alert.alert(
        'Không thể mở email',
        'Thiết bị chưa hỗ trợ ứng dụng gửi email.'
      );
    }
  };

  return (
    <View style={styles.container}>
      <TravelHeader
        subtitle="GET IN TOUCH"
        onMenuPress={() => navigation.openDrawer()}
      />

      <View style={styles.content}>
        <Text style={styles.smallTitle}>CONTACT US</Text>

        <Text style={styles.title}>Liên hệ</Text>

        <Text style={styles.description}>
          Cảm ơn bạn đã quan tâm đến WONDER ISLAND.
          Nếu có góp ý hoặc muốn chia sẻ trải nghiệm,
          bạn có thể liên hệ qua thông tin bên dưới.
        </Text>

        <View style={styles.card}>
          <View style={styles.contactItem}>
            <Text style={styles.icon}>✉</Text>

            <View style={styles.info}>
              <Text style={styles.label}>EMAIL</Text>
              <Text style={styles.value}>
                tiendat@example.com
              </Text>
            </View>
          </View>

          <View style={styles.contactItem}>
            <Text style={styles.icon}>⌖</Text>

            <View style={styles.info}>
              <Text style={styles.label}>ĐỊA ĐIỂM</Text>
              <Text style={styles.value}>
                Nha Trang, Khánh Hòa
              </Text>
            </View>
          </View>

          <View style={styles.contactItem}>
            <Text style={styles.icon}>◈</Text>

            <View style={styles.info}>
              <Text style={styles.label}>DỰ ÁN</Text>
              <Text style={styles.value}>
                React Native – Bài tập 8
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={openEmail}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            Gửi email góp ý →
          </Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          WONDER ISLAND là sản phẩm học tập,
          không phải ứng dụng chính thức của VinWonders.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 22,
  },

  smallTitle: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  title: {
    color: colors.navy,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 6,
  },

  description: {
    color: colors.subText,
    fontSize: 13,
    lineHeight: 22,
    marginTop: 13,
  },

  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 20,
    marginTop: 25,
  },

  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  icon: {
    color: colors.ocean,
    fontSize: 25,
    width: 45,
  },

  info: {
    flex: 1,
  },

  label: {
    color: colors.subText,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },

  value: {
    color: colors.navy,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 5,
  },

  button: {
    backgroundColor: colors.ocean,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 22,
  },

  buttonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '900',
  },

  note: {
    color: colors.subText,
    fontSize: 11,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 25,
  },
});
