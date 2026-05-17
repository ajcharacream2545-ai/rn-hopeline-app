import { router } from "expo-router";
import React from "react";
import { Dimensions, Image, Pressable, StyleSheet, View } from "react-native";

const PURPLE = "#3B0A57";

const { width } = Dimensions.get("window");

const CARD_SIZE = width * 0.65;

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <Pressable onPress={() => router.push("/signin")}>
          <View style={styles.card}>
            <Image
              source={require("../assets/images/hopeline.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PURPLE,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,

    backgroundColor: "#FFFFFF",
    borderRadius: 22,

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 8,
  },

  logo: {
    width: "80%",
    height: "80%",
  },
});
