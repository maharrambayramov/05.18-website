import React from "react";
import { NavLink } from "react-router-dom";
import { Box, Flex, Heading, HStack, Button, Badge } from "@chakra-ui/react";
import { useBasket } from "../../basket";

const linkStyle = ({ isActive }) => ({ fontWeight: isActive ? 700 : 400, color: "white" });

const Header = () => {
  const { count } = useBasket();

  return (
    <Flex as="header" bg="brand.900" color="white" position="sticky" top={0} zIndex={10} shadow="md" px={8} py={4} justify="space-between" align="center" wrap="wrap" gap={3}>
      <Heading size="md">Tech<Box as="span" color="accent.400">Shop</Box></Heading>
      <HStack spacing={6}>
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
        <NavLink to="/products" style={linkStyle}>Products</NavLink>
        <NavLink to="/basket" style={linkStyle} aria-label={`Basket, ${count} items`}>
          Basket
          {count > 0 && (
            <Badge ml={2} colorScheme="accent" variant="solid" borderRadius="full" px={2}>{count}</Badge>
          )}
        </NavLink>
        <Button as={NavLink} to="/admin" size="sm" colorScheme="whiteAlpha">Admin</Button>
      </HStack>
    </Flex>
  );
};

export default Header;
