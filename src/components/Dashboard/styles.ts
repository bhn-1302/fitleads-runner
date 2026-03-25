import styled from "styled-components";
import { theme } from "../../styles/theme";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

export const Title = styled.h2`
  font-size: ${theme.typography.subtitle};
`;

export const Grid = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
`;

export const Card = styled.div`
  flex: 1;

  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.lg};

  background: ${theme.colors.surface};

  display: flex;
  flex-direction: column;
  align-items: center;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
`;

export const Value = styled.span`
  font-size: 22px;
  font-weight: bold;
`;

export const Label = styled.span`
  font-size: ${theme.typography.small};
  color: ${theme.colors.textSecondary};
`;

export const Types = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
`;

export const TypeItem = styled.span`
  font-size: ${theme.typography.small};
  padding: 4px 8px;
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surface};
`;

export const ChartContainer = styled.div`
  width: 100%;
  height: 200px;
`;