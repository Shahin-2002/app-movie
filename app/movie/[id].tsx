import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import { router, useLocalSearchParams } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMoviesDetails } from "@/services/api";
import { icons } from "@/constants/icons";

interface MovieInfoProps {
  label: string;
  value: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View
    style={{
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      marginTop: 10,
    }}
  >
    <Text style={{ color: "#b9b4b4ff", fontWeight: "normal", fontSize: 14 }}>
      {label}
    </Text>

    <Text
      style={{
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 14,
        marginTop: 5,
      }}
    >
      {value || "N/A"}
    </Text>
  </View>
);

const MovieDetails = () => {
  const { id } = useLocalSearchParams();

  const { data: movie, loading } = useFetch(() =>
    fetchMoviesDetails(id as string)
  );


  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 80,
        }}
      >
        <View>
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500/${movie?.poster_path}`,
            }}
            style={{ width: "100%", height: 400 }}
            resizeMode="stretch"
          />
        </View>
        <View style={styles.layer}>
          <Text
            style={{
              fontSize: 24 /* text-2xl */,
              color: "#fff" /* text-white */,
              fontWeight: "bold" /* font-bold */,
            }}
          >
            {movie?.title}
          </Text>
          <View style={styles.textStyle}>
            <Text
              style={{
                fontSize: 14,
                color: "#b9b4b4ff" /* text-gray-400 */,
              }}
            >
              {movie?.release_date?.split("-")[0]}
            </Text>
            <Text
              style={{ fontSize: 14, color: "#b9b4b4ff" /* text-gray-400 */ }}
            >
              {movie?.runtime} min
            </Text>
          </View>
          <View style={styles.textDataMovie}>
            <Image source={icons.star} style={{ width: 20, height: 20 }} />
            <Text
              style={{ color: "#ffffff", fontWeight: "bold" /* text-white */ }}
            >
              {Math.round(movie?.vote_average ?? 0)} / 10
            </Text>
            <Text style={{ color: "#b9b4b4ff" /* text-gray-400 */ }}>
              ({movie?.vote_count} votes)
            </Text>
          </View>
          <MovieInfo label="Overview" value={movie?.overview} />
          <MovieInfo
            label="Genres"
            value={
              movie?.genres?.map((genre) => genre.name).join(", ") || "N/A"
            }
          />
          <View
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "50%",
             
            }}
          >
            <MovieInfo label="Budget" value={`$${movie?.budget / 1000000} million`} />
            <MovieInfo label="Revenue" value={`$${Math.round(movie?.revenue / 1000000)} million`} />
          </View>
          <MovieInfo label="Production Companies" value={movie?.production_companies?.map((company) => company.name).join(", ") || "N/A"} />
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.backPage} onPress={() => router.back()}>
        <Image source={icons.arrow} style={{ width: 24, height: 24 ,marginRight: 8 ,marginTop: 8 , transform: [{ rotate: "180deg" }] }} tintColor={"#ffffff"} />
            <Text style={{ color: "#ffffff", fontWeight: "bold" }}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0d23",
  },
  layer: {
    display: "flex",
    flexDirection: "column", // flex-col
    alignItems: "flex-start", // item-start
    justifyContent: "center", // justify-center
    marginTop: 20, // 1.25rem ≈ 20px
    paddingLeft: 5, // 1.25rem ≈ 5px
    paddingRight: 5, // 1.25rem ≈ 5px
    marginLeft: 5, // ml-5
  },
  textStyle: {
    flexDirection: "row", // flex-row
    alignItems: "center", // items-center
    marginTop: 10, // 0.625rem ≈ 10px (0.625 * 16)
    gap: 10, // gap-1.25 (1.25 × 0.25rem = 0.3125rem)
  },
  textDataMovie: {
    flexDirection: "row", // flex-row
    alignItems: "center", // item-center
    backgroundColor: "#14142eff", // bg-dark-100 (بسته به تعریف رنگ شما، این مقدار رو تنظیم کن)
    paddingLeft: 8, // px-2 (2 × 4px)
    paddingRight: 8,
    paddingTop: 4, // py-1 (1 × 4px)
    paddingBottom: 4,
    borderRadius: 6, // rounded-md (معمولاً حدود 6px)
    gap: 8, // gap-2 (2 × 4px)
    marginTop: 8, // mt-2 (2 × 4px)
  },
  backPage:{
  position: "absolute",          // absolute
  bottom: 20,                   // bottom-5 (5 × 4px = 20px)
  left: 0,                      // left-0
  right: 0,                     // right-0
  marginLeft: 20,               // mx-5 → margin-horizontal = 5 × 4px = 20px
  marginRight: 20,
  backgroundColor: "#FF6F61",   // bg-accent (باید مقدار دقیق رنگت رو جایگزین کنی)
  borderRadius: 12,             // rounded-lg (معمولاً حدود 12px)
  paddingTop: 14,               // py-3.5 → 3.5 × 4px = 14px
  paddingBottom: 14,
  display: "flex",              // flex
  flexDirection: "row",         // flex-row
  alignItems: "center",         // items-center
  justifyContent: "center",     // justify-center
  zIndex: 50,                  // z-50
}

});
