import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox";
import { CheckIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cx } from "../../../styled-system/css";
import { createSlotRecipeContext } from "../../../styled-system/jsx";
import { checkbox } from "../../../styled-system/recipes";

const { withContext, withProvider } = createSlotRecipeContext(checkbox);
const Root = withProvider(ArkCheckbox.Root, "root");

export const Checkbox = {
  Root: ({ className, ...props }: ComponentProps<typeof Root>) => (
    <Root className={cx(className, "group")} {...props} />
  ),
  Control: withContext(ArkCheckbox.Control, "control"),
  Label: withContext(ArkCheckbox.Label, "label"),
  Indicator: withContext(ArkCheckbox.Indicator, "indicator"),
  HiddenInput: withContext(ArkCheckbox.HiddenInput, "hidden"),
  CheckIcon: withContext(CheckIcon, "check"),
};

export type AccordionProps = React.ComponentProps<(typeof Checkbox)["Root"]>;
