import SearchBar from "@/components/searchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";
import React from "react";
import {
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
  FlatList,
  StyleSheet,
} from "react-native";
import useFetch from "@/services/useFetch";
import { fetchPopularMovies } from "../../services/api";
import MovieCard from "@/components/movieCard";
import { getTerendingMovies } from "@/services/appwrite";
import TerendingCard from "@/components/terendingCard";



export default function Index() {
  const router = useRouter();

  const {
    data: trendingMovie,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(getTerendingMovies);

  const {
    data: movieData,
    loading: movieLoading,
    error: movieError,
  } = useFetch(() =>
    fetchPopularMovies({
      query: "",
    })
  );

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.layer} />
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} style={styles.box} />

        {movieLoading || trendingLoading ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            style={styles.viewStyle}
          />
        ) : movieError || trendingError ? (
          <Text>Error {movieError?.message || trendingError?.message}</Text>
        ) : (
          <View style={styles.searchBar}>
            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for a movie"
            />
            {trendingMovie && (
              <View style={{ marginTop: 20 }}>
                <Text style={styles.trendingMovie}>Trending Movie</Text>

                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
                  style={{ marginTop: 20, marginBottom: 20 }}
                  data={trendingMovie}
                  renderItem={({ item, index }) => (
                    <TerendingCard movie={item} index={index} />
                  )}
                  keyExtractor={(item) => item.movie_id.toString()}
                />
              </View>
            )}
            <>
              <Text style={styles.textStyle}>Latest Movies</Text>

              <FlatList
                data={movieData}
                renderItem={({ item }) => <MovieCard {...item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 20, // معادل gap-2
                  paddingRight: 5,
                  marginBottom: 10, // معادل mb-5
                }}
                scrollEnabled={false}
                style={styles.scrollView}
              />
            </>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0d23", // یا رنگ واقعی theme شما برای "primary"
  },
  layer: {
    position: "absolute",
    width: "100%",
    zIndex: 0,
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 20, // چون px-5 → 5 * 4 = 20px
  },
  box: {
    width: 48, // w-12 → 12 × 4 = 48
    height: 40, // h-10 → 10 × 4 = 40
    marginTop: 80, // mt-20 → 20 × 4 = 80
    marginBottom: 20, // mb-5 → 5 × 4 = 20
    alignSelf: "center", // mx-auto → مرکزچینی افقی
  },
  searchBar: {
    flex: 1,
    marginTop: 20,
  },
  viewStyle: {
    marginTop: 40, // mt-10 یعنی 10 * 4 = 40 پیکسل
    alignSelf: "center", // self-center یعنی مرکزچینی خودش به صورت افقی
  },
  textStyle: {
    fontSize: 18, // text-lg معادل تقریباً 18px است
    color: "#ffffff", // text-white
    fontWeight: "bold", // font-bold
    marginTop: 20, // mt-5 → 5 * 4 = 20px
    marginBottom: 12, // mb-3 → 3 * 4 = 12px
  },
  textDataMovie: {
    fontSize: 16, // text-base معادل تقریباً 16px است
    color: "#ffffff", // text-white
    marginTop: 8, // mt-2 → 2 * 4 = 8px
  },
  scrollView: {
    marginTop: 8, // چون mt-2 = 0.5rem = 8px
    paddingBottom: 128, // چون pb-32 = 8rem = 128px
  },
  trendingMovie: {
    fontSize: 18, // text-lg معادل تقریباً 18px است
    color: "#ffffff", // text-white
    fontWeight: "bold", // font-bold
    marginTop: 20, // mt-5 → 5 * 4 = 20px
    marginBottom: 12, // mb-3 → 3 * 4 = 12px
  },
});
