import React from "react";
import { Text, TextProps } from "react-native";
import { Typography } from "@/constants/Colors";

interface BilingualTextProps extends TextProps {
  hindi: string;
  english: string;
  language?: "hi" | "en";
  lineHeight?: number;
}

export const BilingualText: React.FC<BilingualTextProps> = ({
  hindi,
  english,
  language = "en",
  lineHeight,
  style,
  ...props
}) => {
  const text = language === "hi" ? hindi : english;
  const defaultLineHeight = lineHeight || Typography.lineHeight.relaxed;

  const fontSize =
    style && typeof style === "object" && "fontSize" in style
      ? (style.fontSize as number)
      : 16;

  return (
    <Text
      style={[{ lineHeight: fontSize * defaultLineHeight }, style]}
      {...props}
    >
      {text}
    </Text>
  );
};
