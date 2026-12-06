import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Box, Container, Heading, Text, Button, SimpleGrid } from "@chakra-ui/react";
import { getProducts } from "../../api";
import ProductCard from "../../Components/Shared/ProductCard";

const Home = () => {
  const [products] = useState(getProducts);

  return (
    <>
      <Box bgGradient="linear(to-r, teal.500, blue.500)" color="white" py={20} textAlign="center" px={4}>
        <Heading size="2xl" mb={4}>Tech you'll love</Heading>
        <Text fontSize="lg" mb={8}>Headphones, keyboards, monitors and more at fair prices.</Text>
        <Button as={Link} to="/products" size="lg" colorScheme="whiteAlpha">Shop now</Button>
      </Box>
      <Container maxW="6xl" py={12}>
        <Heading size="lg" mb={6}>Featured products</Heading>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
          {products.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
        </SimpleGrid>
      </Container>
    </>
  );
};

export default Home;
