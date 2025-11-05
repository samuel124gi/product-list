import styled from "@emotion/styled";
import type { ButtonVariant } from "../../types/components";
import colors from "../../styles/colors";

export const StyledButton = styled.button<{ variant: ButtonVariant }>`
  cursor: pointer;
  ${({ variant }) =>
    variant === "primary" &&
    `
  width: 160px;
  height: 44px;
  position: absolute;
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  border-radius: 24px;
  background: ${colors.white};
  border: 1.5px solid ${colors.secondary01};
  bottom: -20px;
  left: 50px;
  z-index: 11;
  font-size:14px;
  color: ${colors.secondary06};
  letter-spacing:0%;
  `}
  ${({ variant }) =>
    variant === "secondary" &&
    `
  width: 160px;
  height: 44px;
  position: absolute;
  display: flex;
  align-items: center;
  padding: 0px 12px;
  justify-content: space-between;
  border-radius: 24px;
  background: ${colors.primary01};
  border: none;
  bottom: -20px;
  left: 50px;
  z-index: 11;
  font-size:14px;
  color: ${colors.white};
  letter-spacing:0%;
  `}
   ${({ variant }) =>
    variant === "tertiary" &&
    `
  width: 100%;
  height: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  padding: 0px 12px;
  justify-content: center;
  border-radius: 24px;
  background: ${colors.primary01};
  border: none;
  bottom: -20px;
  left: 50px;
  z-index: 11;
  font-size:14px;
  color: ${colors.white};
  letter-spacing:0%;
  `}
`;
