import React from "react";
import { Box, Image, Heading, Text, Badge, Flex, Button, useToast } from "@chakra-ui/react";
import { useBasket } from "../../basket";

const ProductCard = ({ product }) => {
  const { add } = useBasket();
  const toast = useToast();

  const handleAdd = () => {
    add(product);
    toast({ title: `${product.name} added to basket`, status: "success", duration: 1500, position: "top-right" });
  };

  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden" bg="white" _hover={{ shadow: "lg" }} transition="0.2s">
      <Image src={product.image} alt={product.name} h="180px" w="100%" objectFit="cover" />
      <Box p={4}>
        <Badge colorScheme="teal" mb={2}>{product.category}</Badge>
        <Flex justify="space-between" align="center">
          <Heading size="sm">{product.name}</Heading>
          <Text fontWeight="bold" color="teal.600">${product.price}</Text>
        </Flex>
        <Button mt={4} w="100%" colorScheme="teal" size="sm" onClick={handleAdd}>
          Add to basket
        </Button>
      </Box>
    </Box>
  );
};

export default ProductCard;
