import React from "react";
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  PressableProps,
} from "react-native";
import { Colors, Spacing, BorderRadius, FontSize } from "@/constants/Colors";

interface ButtonProps extends PressableProps {
  title: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  title,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  style,
  ...props
}: ButtonProps) {
  const buttonStyles = [
    styles.base,
    styles[`size_${size}`],
    styles[`variant_${variant}`],
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`text_${size}`],
    variant === "outline" ? styles.text_outline : styles.text_solid,
  ];

  return (
    <Pressable
      style={({ pressed }) => {
        const allStyles: any = [
          styles.base,
          styles[`size_${size}`],
          styles[`variant_${variant}`],
          disabled && styles.disabled,
          pressed && styles.pressed,
          style,
        ];
        return allStyles;
      }}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" ? Colors.sacred.saffron : Colors.white}
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  // Sizes
  size_sm: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  size_md: {
    paddingVertical: Spacing.md + 2,
    paddingHorizontal: Spacing.xl,
  },
  size_lg: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xxl,
  },
  // Variants
  variant_primary: {
    backgroundColor: Colors.sacred.saffron,
  },
  variant_secondary: {
    backgroundColor: Colors.sacred.tulsi,
  },
  variant_outline: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: Colors.sacred.saffron,
    shadowOpacity: 0,
    elevation: 0,
  },
  // States
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  // Text styles
  text: {
    fontWeight: "700",
  },
  text_sm: {
    fontSize: FontSize.sm,
  },
  text_md: {
    fontSize: FontSize.md,
  },
  text_lg: {
    fontSize: FontSize.lg,
  },
  text_solid: {
    color: Colors.white,
  },
  text_outline: {
    color: Colors.sacred.saffron,
  },
});
