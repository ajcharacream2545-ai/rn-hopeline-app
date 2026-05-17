import { Link } from "expo-router";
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

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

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
            <Text style={styles.title}>Create your Account</Text>

            {/* Email */}
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#9AA0A6"
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />

            {/* Password */}
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor="#9AA0A6"
              secureTextEntry
              style={styles.input}
            />

            {/* Confirm Password */}
            <TextInput
              value={confirm}
              onChangeText={setConfirm}
              placeholder="Confirm Password"
              placeholderTextColor="#9AA0A6"
              secureTextEntry
              style={styles.input}
            />

            {/* Sign Up */}
            <Pressable onPress={() => {}} style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Sign Up</Text>
            </Pressable>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Or sign up with</Text>
              <View style={styles.divider} />
            </View>

            {/* Social Buttons */}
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
              Already have an account?{" "}
              <Link href="/signin" style={styles.footerLink}>
                Sign In
              </Link>
            </Text>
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
    height: 52,
    borderRadius: 14,
    backgroundColor: "#F2F4F7",

    paddingHorizontal: 16,
    color: "#111111",
    fontSize: 15,

    marginBottom: 14,
  },

  primaryBtn: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#3B0A57",
    opacity: 1,

    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },

    elevation: 5,
    marginTop: 6,
  },

  primaryText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 12,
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
    marginBottom: 18,
  },

  socialBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",

    borderWidth: 1,
    borderColor: "#E6E8EC",

    alignItems: "center",
    justifyContent: "center",
  },

  socialImg: {
    width: 20,
    height: 20,
  },

  footer: {
    textAlign: "center",
    color: "#444444",
    marginTop: 8,
    fontWeight: "600",
  },

  footerLink: {
    color: PURPLE,
    fontWeight: "800",
  },
});
