import styled from "styled-components";
import { theme } from "../../styles/theme";

export const Button = styled.button`
  width: 100%;
  min-height: 48px;
  background: ${theme.colors.primaryGradient};
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  cursor: pointer;

  &:active {
  transform: scale(0.97);
}
`;
