import { defineSlotRecipe } from "../../utils/define-recipe";

export const accordion = defineSlotRecipe({
  className: "accordion",
  slots: ["root", "item", "trigger", "content", "body", "indicator", "arrow"],
  description: "Styles for the Accordion component",
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      inlineSize: "100%",
      bg: "surface",
      color: "surface.text",
      rounded: "xl",
      border: "1px solid",
      borderColor: "border",
      overflow: "hidden",
    },
    item: {
      "&:not(:last-child)": {
        borderBlockEnd: "1px solid",
        borderColor: "border",
      },
    },
    trigger: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "md",
      inlineSize: "100%",
      p: "md",
      textAlign: "left",
      fontWeight: "bold",
      cursor: "pointer",
      _disabled: { cursor: "not-allowed", opacity: 0.5 },
    },
    content: {
      overflow: "hidden",
      _open: {
        animationName: "slideDown",
        animationDuration: "250ms",
        animationTimingFunction: "ease-out",
      },
      _closed: {
        animationName: "slideUp",
        animationDuration: "200ms",
        animationTimingFunction: "ease-out",
      },
    },
    body: {
      px: "md",
      pb: "md",
    },
    indicator: {
      display: "inline-flex",
      transition: "transform 150ms",
      _open: { transform: "rotate(180deg)" },
    },
  },
});
