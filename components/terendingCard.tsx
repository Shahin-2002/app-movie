import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import { Link } from "expo-router";
import MaskedView from "@react-native-masked-view/masked-view";
import { images } from "@/constants/images";

const TrendingCard = ({
  movie: { movie_id, title, poster_url },
  index,
}: TrendingCardProps) => {
  return (
    <Link href={`/movie/${movie_id}`} asChild>
      <TouchableOpacity
        style={{ position: "relative", width: 100, paddingLeft: 10 }}
      >
        <Image
          source={{ uri: poster_url }}
          style={{ width: 100, height: 150 }}
          resizeMode="cover"
        />
        <View
          style={{
            position: "absolute",
            bottom: 8, // 9 × 4 (0.25rem*4=1rem=16px، 9*4=36px)
            left: -14, // -3.5 × 4
            paddingLeft: 8,
            paddingRight: 8,
            paddingTop: 4,
            paddingBottom: 4,
            borderRadius: 9999,
            width: 40,
            height: 40,
            overflow: "hidden", // بهتره اضافه کنی برای ماسک
          }}
        >
          <MaskedView
            style={{ flex: 1 }}
            maskElement={
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ color: "white", fontWeight: "bold", fontSize: 24 }}
                >
                  {index + 1}
                </Text>
              </View>
            }
          >
            <Image
              source={images.rankingGradient}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
          </MaskedView>
        </View>
        <Text numberOfLines={1} style={{ color: "#b9b4b4ff", fontWeight: "bold", fontSize: 14 , marginTop: 7 }}>{title}</Text>
      </TouchableOpacity>
    </Link>
  );
};

export default TrendingCard;

const styles = StyleSheet.create({});
