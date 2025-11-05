import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${colors.secondary04};
  // position: relative;
`;

export const InnerContainer = styled.div`
  width: 1150px;
  max-width: 1150px;
  margin: 40px 0px;
  display: flex;
  gap: 32px;
`;

export const CartContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;
export const Heading = styled.h1`
  font-size: 40px;
  font-weight: bold;
  line-height: 120%;
`;

export const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 24px;
  width: 800px;
`;
export const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  background: ${colors.white};
  border-radius: 12px;
  width: 300px;
  height: fit-content;
  padding: 24px;
  gap: 24px;
  margin: 20px 0px 0px 0px;
`;

export const EmptyCartHeading = styled.h1`
  font-size: 24px;
  font-weight: bold;
  color: ${colors.primary01};
`;

export const EmptyCartImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
`;
export const EmptyCartText = styled.h1`
  font-size: 14px;
  letter-spacing: 0%;
  font-weight: 400;
  color: ${colors.primary02};
`;

export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 26px;
`;

export const ImageContainer = styled.div`
  position: relative;
  width: 250px;
  height: 240px;
  border-radius: 8px;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
export const CardHeading = styled.p`
  font-size: 14px;
  letter-spacing: 0%;
  color: ${colors.primary02};
`;
export const Title = styled.p`
  font-size: 16px;
  letter-spacing: 0%;
  color: ${colors.secondary06};
`;

export const Price = styled.p`
  font-size: 16px;
  letter-spacing: 0%;
  color: ${colors.primary01};
  font-weight: 600;
`;
export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
`;
export const Circles = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  border: 1px solid ${colors.white};
`;

export const CartFlexContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const LeftCartContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
`;

export const TotalCartContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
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
export const Line = styled.div`
  height: 1px;
  background: ${colors.secondary03};
  width: 100%;
`;

export const CancelButton = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid ${colors.secondary01};
  border-radius: 50%;
  cursor: pointer;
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
export const CarbonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.secondary04};
  height: 52px;
  gap: 8px;
  border-radius: 8px;
`;

export const CarbonText = styled.p`
  font-size: 14px;
  color: ${colors.secondary06};
`;

export const CarbonSpan = styled.span`
  font-size: 14px;
  font-weight: bold;
  color: ${colors.secondary06};
`;
