import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { ButtonProps } from "@/types";

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
}) => {
  const getButtonStyle = () => {
    if (disabled) {
      return styles.buttonDisabled;
    }

    switch (variant) {
      case "primary":
        return styles.buttonPrimary;
      case "secondary":
        return styles.buttonSecondary;
      case "outline":
        return styles.buttonOutline;
      default:
        return styles.buttonPrimary;
    }
  };

  const getTextStyle = () => {
    if (disabled) {
      return styles.textDisabled;
    }

    switch (variant) {
      case "outline":
        return styles.textOutline;
      default:
        return styles.textDefault;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, getButtonStyle()]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === "outline" ? "#0ea5e9" : "#ffffff"}
          style={styles.loader}
        />
      )}
      <Text style={[styles.text, getTextStyle()]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: "#0284c7", // primary-600
  },
  buttonSecondary: {
    backgroundColor: "#4b5563", // gray-600
  },
  buttonOutline: {
    borderWidth: 2,
    borderColor: "#0284c7", // primary-600
    backgroundColor: "transparent",
  },
  buttonDisabled: {
    backgroundColor: "#d1d5db", // gray-300
  },
  text: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  textDefault: {
    color: "#ffffff",
  },
  textOutline: {
    color: "#0284c7", // primary-600
  },
  textDisabled: {
    color: "#6b7280", // gray-500
  },
  loader: {
    marginRight: 8,
  },
});

export default Button;
