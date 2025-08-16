import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const Login = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const words = [
    "Founders",
    "builders",
    "developers",
    "Investors",
    "Artists",
    "friends",
  ];

  useEffect(() => {
    const currentWord = words[currentWordIndex];

    if (isDeleting) {
      // Deleting effect
      if (currentText.length > 0) {
        const timer = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, 50);
        return () => clearTimeout(timer);
      } else {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    } else {
      // Typing effect
      if (currentText.length < currentWord.length) {
        const timer = setTimeout(() => {
          setCurrentText(currentWord.slice(0, currentText.length + 1));
        }, 100);
        return () => clearTimeout(timer);
      } else {
        // Wait before starting to delete
        const timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [currentText, currentWordIndex, isDeleting, words]);

  const handleGoogleSignIn = () => {
    // Handle Google sign in logic here
    console.log("Google sign in pressed");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.mainContent}>
          <View style={styles.textContainer}>
            <Text style={styles.tagline}>
              Find {currentText}
              <Text style={styles.cursor}>_</Text> on
            </Text>

            {/* Brand Name */}
            {/* <Text style={styles.brandName}>|Necta</Text> */}
            <Image
              source={require("../../../assets/necta.png")}
              style={styles.nectaLogo}
            />

            {/* Description */}
            <Text style={styles.description}>
              Your AI Social networking agent for real-world events
              {"\n"}
              Connect with purpose before the first handshake.
            </Text>
          </View>

          {/* Google Sign In Button */}
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleSignIn}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: "https://i.ibb.co/2YPpNbBV/google.png" }}
              style={styles.googleIcon}
              resizeMode="contain"
            />
            <Text style={styles.buttonText}>Continue with Google</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a0b2e", // Exact background color from the image
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 24,
  },
  nectaLogo: {
    width: 320, // width={20}
    height: 100, // height={20}
    marginBottom: 16,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 10,
  },
  tagline: {
    fontSize: 18, // text-lg equivalent
    color: "#ffffff",
    fontWeight: "500", // font-medium
    textAlign: "center",
    marginBottom: 16, // md:pb-4 equivalent
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  brandName: {
    fontSize: 120, // text-[100px] equivalent
    color: "#ffffff",
    fontWeight: "800", // font-extrabold
    textAlign: "center",
    marginBottom: 16, // mb-4 equivalent
    letterSpacing: 1,
  },
  description: {
    fontSize: 14, // text-xs equivalent
    color: "#9ca3af", // text-gray-400 equivalent
    fontWeight: "400",
    textAlign: "center",
    lineHeight: 20,
    letterSpacing: 0.3,
    marginBottom: 32, // mb-8 equivalent
    maxWidth: width * 0.8,
  },
  googleButton: {
    backgroundColor: "#ffffff", // bg-white
    borderRadius: 50, // rounded-full
    paddingVertical: 14, // py-3 equivalent
    paddingHorizontal: 24, // Restore horizontal padding for proper button sizing
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    // Remove fixed width constraints to let button size naturally
  },
  googleIcon: {
    width: 20, // width={20}
    height: 20, // height={20}
    marginRight: 10,
  },
  buttonText: {
    fontSize: 16, // text-sm equivalent
    color: "#3c4043", // text-[#3c4043]
    fontWeight: "400", // font-medium
    letterSpacing: 0.3,
  },
  cursor: {
    fontSize: 18,
    color: "#ffffff",
    fontWeight: "500",
    marginLeft: 2,
  },
});

export default Login;
