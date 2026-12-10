
import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Bước 1: Tạo component Header
const Header = () => (
  <View style={styles.header}>
    <Text style={styles.text}>HEADER</Text>
  </View>
);

// Bước 2: Tạo component Main
const Main = () => (
  <View style={styles.main}>
    <Text style={styles.text}>MAIN</Text>
  </View>
);

// Bước 3: Tạo component Footer
const Footer = () => (
  <View style={styles.footer}>
    <Text style={styles.text}>FOOTER</Text>
  </View>
);

// Bước 4: Kết hợp các component trong Home
class Home extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Header />
        <Main />
        <Footer />
      </View>
    );
  }
}

// Bước 5: Hiển thị Home ra giao diện
export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    backgroundColor: '#2563eb',
    padding: 25,
    alignItems: 'center',
    borderRadius: 10,
  },
  main: {
    backgroundColor: '#0f766e',
    flex: 1,
    marginVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  footer: {
    backgroundColor: '#475569',
    padding: 25,
    alignItems: 'center',
    borderRadius: 10,
  },
  text: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
