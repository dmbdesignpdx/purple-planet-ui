import { ark } from "@ark-ui/react/factory";
import { styled } from "../../../styled-system/jsx";
import { button } from "../../../styled-system/recipes";

const StyledButton = styled(ark.button, button);

export type ButtonProps = React.ComponentProps<typeof StyledButton> & {
  "aria-label"?: string;
};

export const Button = ({
  children,
  "aria-label": label,
  ...props
}: ButtonProps) => (
  <StyledButton aria-label={children ? undefined : label} {...props}>
    {children}
  </StyledButton>
);
