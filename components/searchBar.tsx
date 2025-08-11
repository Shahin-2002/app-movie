import { StyleSheet, Text, View, Image, TextInput } from "react-native";
import React from "react";
import { icons } from "@/constants/icons";


interface props {
    placeholder: string;
    onPress?: () => void;
    value?: string;
    onChangeText?: (text: string) => void;

}

const searchBar = ({placeholder, onPress , value, onChangeText} : props) => {

  return (
    <View style={styles.container}>
      <Image
        source={icons.search}
        style={{ width: 20, height: 20 }}
        resizeMode="contain"
        tintColor="#ab8bff"
      />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#A8B5DB"
        value={value}
        onPress={onPress}
        onChangeText={onChangeText}
        style={{ color: "#fff" , width: "100%" }}
      />
    </View>
  );
};

export default searchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row", // flex-row
    alignItems: "center", // item-center (احتمالاً منظور items-center بوده)
    backgroundColor: "#1c1b2e", // فرضی برای bg-dark-200
    borderRadius: 9999, // rounded-full
    paddingHorizontal: 20, // px-5 → 5 * 4 = 20
    paddingVertical: 16, // py-4 → 4 * 4 = 16
  },
  searchBar: {
    flex: 1,
    marginLeft: 10,
    color: "#fffF",
  },
});
