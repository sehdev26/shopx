import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import styled from "styled-components";
import { fetchProductById } from "../api/products"; // ✅ API layer

/* =========================
   Styled Components
========================= */

const Wrapper = styled.div`
  max-width: 1100px;
  margin: 20px auto;
  padding: 0 20px;
`;

const Container = styled.div`
  display: flex;
  gap: 50px;
  padding: 40px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0px 10px 30px rgba(0,0,0,0.1);

  animation: fadeIn 0.5s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(25px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ImageWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Image = styled.img`
  width: 100%;
  max-width: 350px;
  object-fit: contain;
  transition: 0.4s;

  &:hover {
    transform: scale(1.08);
  }
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const BackButton = styled.button`
  margin-bottom: 15px;
  background: none;
  border: none;
  color: #6c3bff;
  font-weight: 600;
  cursor: pointer;
  font-size: 14px;
  align-self: flex-start;

  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h1`
  font-size: 28px;
  margin-bottom: 10px;
`;

const Category = styled.p`
  color: #888;
  text-transform: capitalize;
  margin-bottom: 15px;
`;

const Description = styled.p`
  line-height: 1.6;
  margin-bottom: 20px;
  color: #444;
`;

const Price = styled.h2`
  font-size: 26px;
  margin-top: 10px;
  background: linear-gradient(90deg, #6c3bff, #a88bff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Button = styled.button`
  margin-top: 20px;
  padding: 12px 18px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #6c3bff, #a88bff);
  color: white;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
  }
`;

const CenterMessage = styled.p`
  text-align: center;
  margin-top: 60px;
  color: #888;
`;

/* =========================
   Component
========================= */

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ better control

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err?.message || "⚠️ Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  // Loading UI
  if (loading) return <CenterMessage>Loading product...</CenterMessage>;

  // Error UI
  if (error) return <CenterMessage>{error}</CenterMessage>;

  // Safety check
  if (!product) return <CenterMessage>No product found</CenterMessage>;

  return (
    <Wrapper>
      <Container>
        <ImageWrapper>
          <Image
            src={product.thumbnail}
            alt={product.title}
            onError={(e) =>
              (e.target.src = "https://via.placeholder.com/300")
            }
          />
        </ImageWrapper>

        <Content>
          <BackButton onClick={() => navigate(-1)}>← Back</BackButton>

          <Title>{product.title}</Title>
          <Category>{product.category}</Category>
          <Description>{product.description}</Description>
          <Price>${product.price}</Price>

          <Button>Add to Cart</Button>
        </Content>
      </Container>
    </Wrapper>
  );
}

export default ProductDetails;