import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { images } from "@/constants/images";
import MovieCard from "@/components/movieCard";
import { fetchPopularMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/searchBar";
import { updateSearchCount } from "@/services/appwrite";

const Search = () => {
  const [search, setSearch] = useState("");

  const {
    data: movieData,
    loading: movieLoading,
    error: movieError,
    refetch: loadMovies,
    reset,
  } = useFetch(
    () =>
      fetchPopularMovies({
        query: search,
      }),
    false
  );

  useEffect(() => {


    // updateSearchCount(search, movieData[0]);

    const timeOute = setTimeout( async () => {
      if (search.trim()) {
        await loadMovies();
     
      } else {
        reset();
      }
    }, 500);
    return () => clearTimeout(timeOute);
  }, [search]);

  useEffect(()=>{
       if(movieData?.length > 0 && movieData[0]) {
          updateSearchCount(search, movieData[0]);
        }
  }, [movieData]);

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.layer} resizeMode="cover" />

      <FlatList
        data={movieData}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        style={{ paddingHorizontal: 20 }}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "space-between",
          gap: 16,
          marginVertical: 10,
        }}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListHeaderComponent={
          <>
            <View style={styles.rowContainer}>
              <Image source={icons.logo} style={{ width: 48, height: 40 }} />
            </View>
            <View style={{ marginVertical: 20 }}>
              <SearchBar
                placeholder="Search Movies..."
                value={search}
                onChangeText={(text: string) => setSearch(text)}
              />
            </View>

            {movieLoading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                style={{ marginVertical: 20 }}
              />
            )}
            {movieError && (
              <Text style={{ color: "red" }}>{movieError.message}</Text>
            )}

            {!movieLoading &&
              !movieError &&
              search.trim() &&
              movieData?.length > 0 && (
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: "bold",
                    marginBottom: 10,
                  }}
                >
                  Search Results for {""}
                  <Text style={{ color: "#d47ec4ff" }}>{search}</Text>
                </Text>
              )}
              {
                movieData?.length === 0 && (
                  <View style={{ marginTop: 20, alignItems: "center" }}>
                    <Text style={{ color: "#d47ec4ff" }}>No results found</Text>
                  </View>
                )
              }
          </>
        }
      />
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0d23",
  },
  layer: {
    position: "absolute",
    width: "100%",
    zIndex: 0,
  },
  rowContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 80, // mt-20
  },
});
