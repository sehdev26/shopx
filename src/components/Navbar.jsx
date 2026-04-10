import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  margin-bottom: 20px;
  border-radius: 12px;
   margin-bottom: 20px;

  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
`;

const Logo = styled.h2`
  font-size: 20px;
  font-weight: bold;
  background: linear-gradient(90deg, #6c3bff, #a88bff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 20px;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #444;
  font-weight: 500;

  &:hover {
    color: #6c3bff;
  }
`;

function Navbar() {
  return (
    <Nav>
      <Logo>ShopX</Logo>

      <NavLinks>
        <StyledLink to="/">Home</StyledLink>
      </NavLinks>
    </Nav>
  );
}

export default Navbar;