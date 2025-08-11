import { StyleSheet, Text, TouchableOpacity, Image, View } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { icons } from "@/constants/icons";

const movieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link href={`/movie/${id}`} asChild>
      <TouchableOpacity style={{ width: "30%" }}>
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://placehold.co/600x400/1a1a1a/ffffff.png",
          }}
          resizeMode="cover"
          style={styles.image}
        />
        <Text style={styles.titleMovie} numberOfLines={1}>{title}</Text>
        <View style={styles.rowContainer}>
          <Image source={icons.star} style={{ width: 16, height: 16 }} />
          <Text style={styles.score}>{Math.round(vote_average * 10) / 10}</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.dateMovie}> {release_date?.split("-")[0]}</Text>
          {/* <Text style={styles.smallText}>Movie</Text> */}
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default movieCard;

const styles = StyleSheet.create({
  textView: {
    fontSize: 16,
    color: "#ffffff",
    marginTop: 8,
  },
  image: {
    width: "100%", // w-full
    height: 208, // h-52 = 13rem = 13 * 16 = 208px
    borderRadius: 12, // rounded-lg ≈ 12px (بسته به طراحی اپ)
    backgroundColor: "#1a1a1a",
  },
  titleMovie: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginTop: 8,
    textAlign: "center",
  },
  rowContainer: {
    flexDirection: "row", // flex-row
    alignItems: "center", // items-center
    justifyContent: "flex-start", // justify-start
    columnGap: 4, // gap-x-1 → 1 * 4px = 4px
  },
  score: {
    fontSize: 12,
    color: "#ffffff",
    // marginTop: 8,
    textTransform: "capitalize", // text-capitalize
  },
  dateMovie: {
    fontSize: 12,
    color: "#ffffff",
    // marginTop: 8,
    textAlign: "center",
  },
  rowBetween: {
    flexDirection: "row", // flex-row
    alignItems: "center", // items-center (درستش: alignItems)
    justifyContent: "space-between", // justify-between
  },
  smallText: {
    fontSize: 10,
    fontWeight: "500",
    color: "#D1D5DB", // رنگ سفارشی معادل light-300
    textTransform: "uppercase",
  },
});
