import styled from "styled-components";
import { theme } from "../../styles/theme";

export const Container = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  overflow-x: auto;

  padding-bottom: ${theme.spacing.sm};
  scroll-behavior: smooth;
`;

export const Day = styled.div<{
  $active?: boolean;
  $today?: boolean;
}>`
  min-width: 64px;
  height: 88px;

  border-radius: ${theme.radius.lg};

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background: ${({ $active, $today }) => {
    if ($active) return theme.colors.primaryGradient;
    if ($today) return "#2a2a2a";
    return theme.colors.surface;
  }};

  color: ${theme.colors.text};

  border: ${({ $today }) =>
    $today ? `1px solid ${theme.colors.primary}` : `1px solid ${theme.colors.border}`};

  box-shadow: ${({ $active }) =>
    $active ? "0 6px 18px rgba(255,107,0,0.4)" : "none"};

  transition: 0.2s;

  &:active {
    transform: scale(0.95);
  }
`;

export const DayName = styled.span`
  font-size: ${theme.typography.small};
  color: ${theme.colors.textSecondary};
`;

export const DayNumber = styled.span`
  font-size: ${theme.typography.subtitle};
  font-weight: bold;
`;

export const Dot = styled.div`
  margin-top: ${theme.spacing.xs};

  width: 6px;
  height: 6px;

  border-radius: 50%;
  background: ${theme.colors.primary};
`;
