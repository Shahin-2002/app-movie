import { View, Text, ImageBackground , StyleSheet} from "react-native";
import React from "react";
import { Image } from "react-native";
import { Tabs } from "expo-router";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";



const _layout = () => {
  const TabIcon = ({ focused, icon, title }: any) => {
    if (focused) {
      return (
        <ImageBackground source={images.highlight} style={styles.container}>
          <Image
            source={icon}
            tintColor="#151312"
            style={{ width: 20, height: 20 }}
          />
          <Text style={styles.text}>{title}</Text>
        </ImageBackground>
      );
    }else{
      return(
        <View style={styles.box}> 
          <Image source={icon} tintColor="#A8B5DB" style={{ width: 20, height: 20 }}/>
        </View>
      )
    }
  };

  return (
    <Tabs 
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle:{
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarStyle:{
          backgroundColor: "#0f0d23",
          borderRadius:50,
          marginHorizontal:20,
          marginBottom:36,
          height: 52,
          position:"absolute",
          overflow:"hidden",
          borderWidth: 1,
          borderColor: "#0f0d23"
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title="Home" />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.search} title="Search" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.person} title="Profile" />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.save} title="Saved" />
          ),
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: "Contact",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.phone} title="Contact" />
          ),
        }}
      />
    </Tabs>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    flex: 1,
    minWidth: 112,
    minHeight: 56, // 14 * 4 = 56px (چون Tailwind → rem * 16px, و 1rem = 4px)
    marginTop: 16, // mt-4 = 4 * 4 = 16px
    justifyContent: "center",
    gap: 6,
    alignItems: "center", // تو کلاس نوشتی `item-center` که درسته `items-center` باشه، معادلش همین‌ـه
    borderRadius: 9999, // rounded-full → حداکثر شعاع ممکن برای دایره‌ای شدن
    overflow: "hidden",
  },
  text: {
    color: "#6B7280", // یا هر رنگ "secondary" دلخواه
    fontSize: 16,
    fontWeight: "600",
  },
  box: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    borderRadius: 9999,
  },
})

export default _layout;
