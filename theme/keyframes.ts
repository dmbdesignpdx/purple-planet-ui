import { defineKeyframes } from "@pandacss/dev";

export const keyframes = defineKeyframes({
  slideDown: {
    from: { opacity: 0.01, height: 0 },
    to: { opacity: 1, height: "var(--height)" },
  },
  slideUp: {
    from: { opacity: 1, height: "var(--height)" },
    to: { opacity: 0.01, height: 0 },
  },
});
