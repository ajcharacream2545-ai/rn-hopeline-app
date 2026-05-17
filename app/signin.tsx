import { Link, router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const PURPLE = "#3B0A57";

const { width } = Dimensions.get("window");

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.safe}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.screen}>
          {/* Logo */}
          <Image
            source={require("../assets/images/hopeline.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.title}>Sign In</Text>

            {/* Email */}
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#D8CBE4"
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />

            {/* Password */}
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor="#D8CBE4"
              secureTextEntry
              style={styles.input}
            />

            {/* Forgot */}
            <Pressable style={styles.forgotWrap}>
              <Text style={styles.forgot}>Forgot Password?</Text>
            </Pressable>

            {/* Sign In */}
            <Pressable onPress={() => {}} style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Sign In</Text>
            </Pressable>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Or sign in with</Text>
              <View style={styles.divider} />
            </View>

            {/* Social */}
            <View style={styles.socialRow}>
              <SocialIcon
                source={require("../assets/images/search.png")}
                label="Google"
              />

              <SocialIcon
                source={require("../assets/images/facebook.png")}
                label="Facebook"
              />

              <SocialIcon
                source={require("../assets/images/twitter.png")}
                label="Twitter"
              />
            </View>

            {/* Footer */}
            <Text style={styles.footer}>
              Don’t have an account?{" "}
              <Link href="/signup" style={styles.footerLink}>
                Sign Up
              </Link>
            </Text>

            {/* Back */}
            <Pressable
              onPress={() => router.replace("/")}
              style={styles.backHome}
            >
              <Text style={styles.backHomeText}>Back to Splash</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function SocialIcon({ source, label }: { source: number; label: string }) {
  return (
    <Pressable accessibilityLabel={label} style={styles.socialBtn}>
      <Image source={source} style={styles.socialImg} resizeMode="contain" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  screen: {
    flex: 1,
    alignItems: "center",
  },

  logo: {
    width: width * 0.55,
    height: width * 0.55,
    marginTop: 40,
    marginBottom: 10,
  },

  form: {
    width: "88%",
    flex: 1,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111111",
    textAlign: "center",
    marginBottom: 24,
  },

  input: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#F2F4F7",

    paddingHorizontal: 16,
    color: "#111111",
    fontSize: 15,

    marginBottom: 14,
  },

  forgotWrap: {
    alignItems: "flex-end",
    marginBottom: 18,
  },

  forgot: {
    color: PURPLE,
    fontWeight: "600",
  },

  primaryBtn: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#3B0A57",
    opacity: 1,

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 5,
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 18,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E6E8EC",
  },

  dividerText: {
    marginHorizontal: 10,
    color: "#666666",
    fontWeight: "600",
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
    marginBottom: 24,
  },

  socialBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: "#FFFFFF",

    borderWidth: 1,
    borderColor: "#E6E8EC",

    justifyContent: "center",
    alignItems: "center",
  },

  socialImg: {
    width: 22,
    height: 22,
  },

  footer: {
    textAlign: "center",
    color: "#444444",
    fontWeight: "600",
  },

  footerLink: {
    color: PURPLE,
    fontWeight: "800",
  },

  backHome: {
    alignSelf: "center",
    marginTop: 24,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  backHomeText: {
    color: "#777777",
    fontWeight: "600",
  },
});
