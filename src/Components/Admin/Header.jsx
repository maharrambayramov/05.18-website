import React from "react";
import { NavLink } from "react-router-dom";
import { Flex, Heading, HStack, Button } from "@chakra-ui/react";

const linkStyle = ({ isActive }) => ({ fontWeight: isActive ? 700 : 400, color: "white" });

const Header = () => (
  <Flex as="header" bg="brand.800" color="white" px={8} py={4} justify="space-between" align="center" wrap="wrap" gap={3}>
    <Heading size="md">TechShop Admin</Heading>
    <HStack spacing={6}>
      <NavLink to="/admin" end style={linkStyle}>Dashboard</NavLink>
      <NavLink to="/admin/addproduct" style={linkStyle}>Add product</NavLink>
      <NavLink to="/admin/productstable" style={linkStyle}>Products table</NavLink>
      <Button as={NavLink} to="/" size="sm" colorScheme="whiteAlpha">View shop</Button>
    </HStack>
  </Flex>
);

export default Header;
