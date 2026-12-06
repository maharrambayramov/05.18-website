import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Box, Container, Heading, Text, Button, SimpleGrid, HStack } from "@chakra-ui/react";
import { getProducts } from "../../api";
import ProductCard from "../../Components/Shared/ProductCard";

const Home = () => {
  const [products] = useState(getProducts);

  return (
    <>
      <Box bgGradient="linear(to-br, brand.900, brand.700 60%, brand.500)" color="white" py={{ base: 16, md: 24 }} textAlign="center" px={4}>
        <Text textTransform="uppercase" letterSpacing="widest" fontSize="sm" color="accent.300" fontWeight="bold" mb={3}>
          New season picks
        </Text>
        <Heading size="2xl" mb={4}>Tech you'll love</Heading>
        <Text fontSize="lg" mb={8} color="brand.100">Headphones, keyboards, monitors and more at fair prices.</Text>
        <HStack justify="center" spacing={4}>
          <Button as={Link} to="/products" size="lg" colorScheme="accent" color="brand.900">Shop now</Button>
          <Button as={Link} to="/about" size="lg" variant="outline" color="white" _hover={{ bg: "whiteAlpha.200" }}>
            About
          </Button>
        </HStack>
      </Box>
      <Container maxW="6xl" py={12}>
        <Heading size="lg" mb={6} color="brand.900">Featured products</Heading>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
          {products.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
        </SimpleGrid>
      </Container>
    </>
  );
};

export default Home;
