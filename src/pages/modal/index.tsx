import {
  CartContainer,
  CartFlexContainer,
  CartHeader,
  CartLeftFlexContainer,
  CartMultiplePrice,
  CartNomralPrice,
  CartsContainer,
  CartTimes,
  Container,
  Heading,
  Image,
  ImageContainer,
  InnerContainer,
  LeftCartContainer,
  Line,
  MainContainer,
  TextContainer,
  Title,
  TopContainer,
  Total,
  TotalPrice,
} from "./styles";
import CheckIcon from "../../assets/icons/icon-order-confirmed.svg";

import Button from "../../components/Button";
interface ModalItem {
  image?: any;
  price: number;
  name: string;
  quantity: number;
}

interface Props {
  items: ModalItem[];
  onClose: () => void;
}

const Modal = ({ items, onClose }: Props) => {
  console.log(items);
  return (
    <>
      <MainContainer>
        <InnerContainer>
          <TopContainer>
            <CheckIcon />
            <TextContainer>
              <Heading>Order Confirmed</Heading>
              <Title>We hope you enjoy your food!</Title>
            </TextContainer>
          </TopContainer>

          <CartsContainer>
            {items.map((item) => (
              <>
                <CartContainer>
                  <LeftCartContainer>
                    <ImageContainer>
                      <Image src={item.image.thumbnail} />
                    </ImageContainer>
                    <CartLeftFlexContainer>
                      <CartHeader>{item.name}</CartHeader>
                      <Container>
                        <CartTimes>{item.quantity}x</CartTimes>
                        <CartNomralPrice>
                          @$
                          {item.price}
                        </CartNomralPrice>
                      </Container>
                    </CartLeftFlexContainer>
                  </LeftCartContainer>
                  <CartMultiplePrice>
                    ${item.price * item.quantity}
                  </CartMultiplePrice>
                </CartContainer>
                {items.length > 1 && <Line />}
              </>
            ))}

            {items.length !== 0 && (
              <CartFlexContainer>
                <Total>Order Total</Total>
                <TotalPrice>
                  $
                  {items.reduce(
                    (sum, item) => sum + item.price * item.quantity,
                    0
                  )}
                </TotalPrice>
              </CartFlexContainer>
            )}
          </CartsContainer>

          <Button variant="tertiary" onClick={onClose}>
            Start New Order
          </Button>
        </InnerContainer>
      </MainContainer>
    </>
  );
};

export default Modal;
