import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  height: 100%;
  position: fixed;
  background: rgba(0, 0, 0, 0.3);
  z-index: 11;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-height: 95vh;
  overflow: auto;
  background: ${colors.white};
  border-radius: 12px;
  width: 400px;
  padding: 24px;
  gap: 32px;
`;
export const Heading = styled.h1`
  font-size: 40px;
  font-weight: bold;
  line-height: 120%;
`;

export const TopContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;
export const Title = styled.p`
  font-size: 16px;
  letter-spacing: 0%;
  color: ${colors.primary02};
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
export const Line = styled.div`
  height: 1px;
  background: ${colors.secondary03};
  width: 100%;
`;
export const Total = styled.p`
  font-size: 14px;
  color: ${colors.secondary06};
`;
export const TotalPrice = styled.h1`
  font-size: 24px;
  font-weight: bold;
  letter-spacing: 0%;
  color: ${colors.secondary06};
`;
export const LeftCartContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;

export const CartLeftFlexContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
`;

export const ImageContainer = styled.div`
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 8px;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
`;

export const CartFlexContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
`;

export const CartHeader = styled.p`
  font-size: 14px;
  font-weight: bold;
  color: ${colors.secondary06};
`;
export const CartTimes = styled.p`
  font-size: 14px;
  font-weight: bold;
  color: ${colors.primary01};
`;

export const CartNomralPrice = styled.p`
  font-size: 14px;
  color: ${colors.primary02};
`;
export const CartMultiplePrice = styled.p`
  ]font-size: 14px;
  font-weight: bold;
  color: ${colors.primary02};
`;
export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const CartContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
`;
export const CartsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background: ${colors.secondary04};
  gap: 16px;
  border-radius: 8px;
  padding: 20px;
`;
