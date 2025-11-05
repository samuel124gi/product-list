import {
  CancelButton,
  CarbonContainer,
  CarbonSpan,
  CarbonText,
  CardContainer,
  CardHeading,
  CardsContainer,
  CartContainer,
  CartFlexContainer,
  CartHeader,
  CartMultiplePrice,
  CartNomralPrice,
  CartTimes,
  Circles,
  Container,
  EmptyCart,
  EmptyCartHeading,
  EmptyCartImageContainer,
  EmptyCartText,
  Heading,
  Image,
  ImageContainer,
  InnerContainer,
  LeftCartContainer,
  Line,
  MainContainer,
  Price,
  TextContainer,
  Title,
  Total,
  TotalCartContainer,
  TotalPrice,
} from "./styles";

interface Product {
  name: string;
  price: number;
}

interface CartItem extends Product {
  image?: {
    desktop: string;
  };
  quantity: number;
}
import data from "../../services/data.json";
import CartImage from "../../assets/icons/icon-add-to-cart.svg";
import EmptyCartImage from "../../assets/icons/illustration-empty-cart.svg";
import Button from "../../components/Button";
import PlusIcon from "../../assets/icons/icon-increment-quantity.svg";
import MinusIcon from "../../assets/icons/icon-decrement-quantity.svg";
import RemoveIcon from "../../assets/icons/icon-remove-item.svg";
import CarbonIcon from "../../assets/icons/icon-carbon-neutral.svg";
import Modal from "../modal";
import { useState } from "react";
const Main = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [modal, setModal] = useState<boolean>(false);
  function handleModal() {
    setModal(true);
  }

  function handleClose() {
    setModal(false);
    setCart([]);
  }
  let totalCart = cart.reduce((sum, item) => sum + item.quantity, 0);
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.name === product.name);
      if (existingItem) {
        return prevCart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const decreaseQty = (name: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.name === name ? { ...item, quantity: item.quantity - 1 } : item
      )
    );
  };
  const removeFromCart = (name: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.name !== name));
  };

  const getQuantity = (name: string): number => {
    const found = cart.find((item) => item.name === name);
    return found ? found.quantity : 0;
  };
  return (
    <MainContainer>
      <InnerContainer>
        <CartContainer>
          <Heading>Desserts</Heading>
          <CardsContainer>
            {data.map((product) => {
              const quantity = getQuantity(product.name);
              return (
                <CardContainer key={product.name}>
                  <ImageContainer>
                    <Image src={product.image.desktop} />
                    {quantity > 0 ? (
                      <Button variant="secondary">
                        <Circles onClick={() => decreaseQty(product.name)}>
                          <MinusIcon />
                        </Circles>
                        {quantity}
                        <Circles onClick={() => addToCart(product)}>
                          <PlusIcon />
                        </Circles>
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        onClick={() => addToCart(product)}
                      >
                        <CartImage />
                        Add to Cart
                      </Button>
                    )}
                  </ImageContainer>
                  <TextContainer>
                    <CardHeading>{product.category}</CardHeading>
                    <Title>{product.name}</Title>
                    <Price>${product.price}</Price>
                  </TextContainer>
                </CardContainer>
              );
            })}
          </CardsContainer>
        </CartContainer>
        <EmptyCart>
          <EmptyCartHeading>Your Cart ({totalCart})</EmptyCartHeading>
          {cart.length === 0 ? (
            <EmptyCartImageContainer>
              <EmptyCartImage />
              <EmptyCartText>Your added items will appear here</EmptyCartText>
            </EmptyCartImageContainer>
          ) : (
            <>
              {cart.map((item) => {
                return (
                  <TotalCartContainer>
                    <CartFlexContainer>
                      <LeftCartContainer>
                        <CartHeader key={item.name}>{item.name}</CartHeader>
                        <Container>
                          <CartTimes>{item.quantity}x </CartTimes>
                          <CartNomralPrice>@${item.price}</CartNomralPrice>
                          <CartMultiplePrice>
                            ${item.price * item.quantity}
                          </CartMultiplePrice>
                        </Container>
                      </LeftCartContainer>
                      <CancelButton onClick={() => removeFromCart(item.name)}>
                        <RemoveIcon />
                      </CancelButton>
                    </CartFlexContainer>
                    {cart.length > 1 && <Line />}
                  </TotalCartContainer>
                );
              })}
              {cart.length !== 0 && (
                <CartFlexContainer>
                  <Total>Order Total</Total>
                  <TotalPrice>
                    $
                    {cart.reduce(
                      (sum, item) => sum + item.price * item.quantity,
                      0
                    )}
                  </TotalPrice>
                </CartFlexContainer>
              )}
              <CarbonContainer>
                <CarbonIcon />
                <CarbonText>
                  This is a<CarbonSpan> carbon-neutral</CarbonSpan> delivery
                </CarbonText>
              </CarbonContainer>
              <Button variant="tertiary" onClick={handleModal}>
                Confirm Order
              </Button>
            </>
          )}
        </EmptyCart>
      </InnerContainer>
      {modal && <Modal items={cart} onClose={handleClose} />}
    </MainContainer>
  );
};

export default Main;
