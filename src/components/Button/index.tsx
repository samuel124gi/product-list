import type React from "react";
import type { ButtonVariant } from "../../types/components";
import { StyledButton } from "./styles";

interface ButtonProps {
  variant: ButtonVariant;
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

const Button = ({ variant, label, onClick, children }: ButtonProps) => {
  return (
    <StyledButton variant={variant} onClick={onClick}>
      {label || children}
    </StyledButton>
  );
};

export default Button;
