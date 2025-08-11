import { StyleSheet, Text, View, Image, TouchableOpacity, Linking } from "react-native";
import React from "react";
import { icons } from "@/constants/icons";

const Contact = () => {
  const handlePress = (url) => {
    Linking.openURL(url).catch((err) => {
      console.error("Failed to open URL:", err);
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.styleView}>
        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity onPress={() => handlePress("https://t.me/Shah22iin")}>
            <Image
              source={icons.telegram}
              style={{ width: 40, height: 40, marginRight: 10 }}
              tintColor={"#fff"}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handlePress("https://instagram.com/call.me.shahiin")}>
            <Image
              source={icons.instagram}
              style={{ width: 40, height: 40, marginRight: 10 }}
              tintColor={"#fff"}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handlePress("https://github.com/Shahin-2002")}>
            <Image
              source={icons.github}
              style={{ width: 40, height: 40 }}
              tintColor={"#fff"}
            />
          </TouchableOpacity>
        </View>

        <Text style={{ color: "#fff", fontSize: 18, marginTop: 20 }}>Contact Us</Text>
      </View>
    </View>
  );
};

export default Contact;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0d23",
    padding: 40,
  },
  styleView: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
});
