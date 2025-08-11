import { StyleSheet, Text, View , Image} from "react-native";
import React from "react";
import { icons } from "@/constants/icons";

const saved = () => {
  return (
    <View style={styles.container}>
      <View style={styles.styleView}>
        <Image
          source={icons.save}
          style={{ width: 40, height: 40 }}
          tintColor={"#fff"}
        />

        <Text style={{ color: "#fff", fontSize: 18 }}>Saved</Text>
        <Text style={{ color: "#fff", fontSize: 18 }}>Coming soon</Text>
      </View>
    </View>
  );
};

export default saved;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0d23", // یا رنگ واقعی theme شما برای "primary"
    padding: 40,
  },
  styleView: {
    flex: 1, // flex-1 (پر کردن کل فضای والد)
    display: "flex", // flex
    flexDirection: "column", // flex-col
    justifyContent: "center", // justify-center
    alignItems: "center", // items-center
    gap: 5,
  },
});
