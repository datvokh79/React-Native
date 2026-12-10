import React, { Component } from 'react';
import { View } from 'react-native';

import Header from './Header';
import Main from './Main';
import Footer from './Footer';

class Home extends Component {
  render() {
    return (
      <View style={{ flex: 1 }}>
        <Header />
        <Main />
        <Footer />
      </View>
    );
  }
}

export default Home;
