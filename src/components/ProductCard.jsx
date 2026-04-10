import { Link } from "react-router-dom";
import styled from "styled-components";
import React from "react";
import { truncateText } from "../utils/helpers";

const Card = styled.div`
  background: #fff;
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  overflow: hidden;

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }

  a {
    text-decoration: none;
    color: inherit;
    display: block;
  }
`;

const ImageWrapper = styled.div`
  overflow: hidden;
  border-radius: 10px;
`;

const Image = styled.img`
  width: 100%;
  height: 170px;
  object-fit: contain;
  transition: 0.4s;

  ${Card}:hover & {
    transform: scale(1.1);
  }
`;

const Title = styled.h4`
  font-size: 15px;
  margin: 10px 0 6px;
  color: #1a1625;
  line-height: 1.4;
`;

const Price = styled.p`
  font-weight: 700;
  margin: 6px 0;
  font-size: 15px;

  background: linear-gradient(90deg, #6c3bff, #a88bff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Description = styled.p`
  font-size: 13px;
  color: #777;
  line-height: 1.4;
`;

function ProductCard({ product }) {
  return (
    <Card>
      <Link to={`/product/${product.id}`}>
        <ImageWrapper>
          <Image
            src={product.thumbnail}
            alt={product.title}
            onError={(e) =>
              (e.target.src = "https://via.placeholder.com/150")
            }
          />
        </ImageWrapper>

        {/* Use helper for title */}
        <Title>{truncateText(product.title, 45)}</Title>

        <Price>${product.price}</Price>

        {/* Use helper for description */}
        <Description>{truncateText(product.description, 70)}</Description>
      </Link>
    </Card>
  );
}

// Performance optimization
export default React.memo(ProductCard);