import React from "react";
import { NavLink } from "react-router-dom";
import { Flex, Heading, HStack, Button } from "@chakra-ui/react";

const linkStyle = ({ isActive }) => ({ fontWeight: isActive ? 700 : 400, color: "white" });

const Header = () => (
  <Flex as="header" bg="teal.600" color="white" px={8} py={4} justify="space-between" align="center" wrap="wrap" gap={3}>
    <Heading size="md">TechShop</Heading>
    <HStack spacing={6}>
      <NavLink to="/" end style={linkStyle}>Home</NavLink>
      <NavLink to="/about" style={linkStyle}>About</NavLink>
      <NavLink to="/products" style={linkStyle}>Products</NavLink>
      <Button as={NavLink} to="/admin" size="sm" colorScheme="whiteAlpha">Admin</Button>
    </HStack>
  </Flex>
);

export default Header;
