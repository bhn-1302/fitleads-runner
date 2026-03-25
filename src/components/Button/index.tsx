import * as S from "./styles";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export function Button({ children, onClick }: Props) {
  return <S.Button onClick={onClick}>{children}</S.Button>;
}
