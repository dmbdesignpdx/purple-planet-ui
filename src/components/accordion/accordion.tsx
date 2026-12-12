import { Accordion as ArkAccordion } from "@ark-ui/react/accordion";
import { createSlotRecipeContext } from "../../../styled-system/jsx";
import { accordion } from "../../../styled-system/recipes";

const { withContext, withProvider } = createSlotRecipeContext(accordion);

export const Accordion = {
  Root: withProvider(ArkAccordion.Root, "root"),
  Item: withContext(ArkAccordion.Item, "item"),
  ItemTrigger: withContext(ArkAccordion.ItemTrigger, "trigger"),
  ItemIndicator: withContext(ArkAccordion.ItemIndicator, "indicator"),
  ItemContent: withContext(ArkAccordion.ItemContent, "content"),
};

export type AccordionProps = React.ComponentProps<(typeof Accordion)["Root"]>;
