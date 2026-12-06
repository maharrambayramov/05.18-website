import React from "react";
import { Box, Image, Heading, Text, Badge, Flex } from "@chakra-ui/react";

const ProductCard = ({ product }) => (
  <Box borderWidth="1px" borderRadius="lg" overflow="hidden" bg="white" _hover={{ shadow: "lg" }} transition="0.2s">
    <Image src={product.image} alt={product.name} h="180px" w="100%" objectFit="cover" />
    <Box p={4}>
      <Badge colorScheme="teal" mb={2}>{product.category}</Badge>
      <Flex justify="space-between" align="center">
        <Heading size="sm">{product.name}</Heading>
        <Text fontWeight="bold" color="teal.600">${product.price}</Text>
      </Flex>
    </Box>
  </Box>
);

export default ProductCard;
