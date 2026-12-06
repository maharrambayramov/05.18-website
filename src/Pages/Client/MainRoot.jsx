import React from "react";
import { Outlet, Link as RouterLink } from "react-router-dom";
import { Box, Flex, Link, Text } from "@chakra-ui/react";
import Header from "../../Components/Client/Header";

const MainRoot = () => (
  <Flex minH="100vh" direction="column">
    <Header />
    <Box flex="1">
      <Outlet />
    </Box>
    <Box as="footer" bg="brand.900" color="brand.100" py={6} px={8} textAlign="center" fontSize="sm">
      <Text>
        TechShop demo by Maharram Bayramov · Product photos from Wikimedia Commons (
        <Link as={RouterLink} to="/about" color="accent.300">credits</Link>)
      </Text>
    </Box>
  </Flex>
);

export default MainRoot;
