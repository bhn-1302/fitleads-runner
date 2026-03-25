import styled from "styled-components";
import { theme } from "../../styles/theme";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;

  padding: ${theme.spacing.md};

  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  cursor: default;
`;

export const Title = styled.h1`
  font-size: ${theme.typography.title};
`;

export const SectionTitle = styled.h2`
  font-size: ${theme.typography.subtitle};
`;

export const Card = styled.div<{ $bg: string }>`
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.lg};

  background: ${({ $bg }) => $bg || theme.colors.surface};

  border: 1px solid ${theme.colors.border};

  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);

  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};

  transition: all 0.2s;

  &:active {
    transform: scale(0.98);
  }
`;

export const Type = styled.span`
  font-size: ${theme.typography.body};
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const Date = styled.span`
  font-size: ${theme.typography.small};
  color: ${theme.colors.textSecondary};
`;

export const Button = styled.button`
  width: 100%;
  min-height: 48px;

  border-radius: ${theme.radius.md};

  background: ${theme.colors.primaryGradient};
  color: ${theme.colors.text};

  font-size: ${theme.typography.body};
  font-weight: 600;

  box-shadow: 0 6px 18px rgba(255, 107, 0, 0.35);

  transition: 0.2s;

  &:active {
    transform: scale(0.96);
    box-shadow: 0 3px 10px rgba(255, 107, 0, 0.25);
  }
`;

export const EffortContainer = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
`;

export const EffortButton = styled.button<{ $active?: boolean }>`
  flex: 1;
  min-height: 40px;

  border-radius: ${theme.radius.sm};

  background: ${({ $active }) =>
    $active ? theme.colors.primaryGradient : theme.colors.surface};

  color: ${theme.colors.text};

  border: 1px solid ${theme.colors.border};

  transition: 0.2s;

  &:active {
    transform: scale(0.95);
  }
`;

export const InsightsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

export const Insight = styled.div`
  padding: ${theme.spacing.sm};
  border-radius: ${theme.radius.sm};

  background: linear-gradient(135deg, #1e1e1e, #2a2a2a);

  font-size: ${theme.typography.small};

  border: 1px solid ${theme.colors.border};
`;

export const ExportButton = styled.button`
  width: 100%;
  min-height: 48px;

  border-radius: ${theme.radius.md};

  background: ${theme.colors.secondary};
  color: ${theme.colors.text};

  font-size: ${theme.typography.body};

  &:active {
    transform: scale(0.97);
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  opacity: 0.6;
  margin-top: 16px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 8px;
  border-radius: 8px;
  margin-top: 4px;
`;
