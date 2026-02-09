import { StyleSheet, Text, View, Image } from "react-native";
import dogImage from "../assets/img/dog.jpg"

import React from "react";

const Home = (): React.JSX.Element => {
  return (
    <>
      <View style={styles.container}>
        {/* <Image source={{uri: 'your_image_link'}}> */}
        <Image source={dogImage} style={styles.img}/>
        <Text style={styles.title}>AYOOOO</Text>
        <Text style={{ marginTop: 10, marginBottom: 30 }}>
          Reading list app
        </Text>

        <View>
          <Text style={styles.card}>Hello Devs</Text>
        </View>
      </View>
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  },
  card: {
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 5,
    boxShadow: '4px 4px rgba(0,0,0,0.1',
  },
  img: {
    marginVertical: 20,
    maxWidth: 200,
    maxHeight: 200,
  }
});
