import { defineTextStyles } from "@pandacss/dev";

export const textStyles = defineTextStyles({
  display: {
    description: "The display text style - used for very large text",
    value: {
      fontFamily: "sans",
      fontWeight: "bold",
      fontSize: "3xl",
      lineHeight: "short",
      letterSpacing: "tight",
      textDecoration: "none",
      textTransform: "none",
    },
  },
  body: {
    description: "The body text style - used in paragraphs",
    value: {
      fontFamily: "sans",
      fontWeight: "medium",
      fontSize: "md",
      lineHeight: "base",
      letterSpacing: "loose",
      textDecoration: "none",
      textTransform: "none",
    },
  },
});
