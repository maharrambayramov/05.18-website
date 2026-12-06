import React from "react";
import { Link } from "react-router-dom";
import { Box, Image, Heading, Text, Badge, Flex, Button, IconButton, Tooltip, useToast } from "@chakra-ui/react";
import { EditIcon } from "@chakra-ui/icons";
import { useBasket } from "../../basket";

const ProductCard = ({ product }) => {
  const { add } = useBasket();
  const toast = useToast();

  const handleAdd = () => {
    add(product);
    toast({ title: `${product.name} added to basket`, status: "success", duration: 1500, position: "top-right" });
  };

  return (
    <Box
      position="relative"
      borderRadius="xl"
      overflow="hidden"
      bg="white"
      shadow="sm"
      borderWidth="1px"
      borderColor="brand.50"
      _hover={{ shadow: "xl", transform: "translateY(-4px)" }}
      transition="0.2s"
    >
      <Box bg="gray.50">
        <Image src={product.image} alt={product.name} h="200px" w="100%" objectFit="cover" loading="lazy" />
      </Box>
      <Tooltip label="Edit product" hasArrow>
        <IconButton
          as={Link}
          to={`/admin/editproduct/${product.id}`}
          icon={<EditIcon />}
          aria-label={`Edit ${product.name}`}
          size="sm"
          position="absolute"
          top={3}
          right={3}
          bg="whiteAlpha.900"
          color="brand.700"
          shadow="md"
          _hover={{ bg: "white", color: "brand.900" }}
        />
      </Tooltip>
      <Box p={4}>
        <Badge colorScheme="accent" variant="subtle" mb={2}>{product.category}</Badge>
        <Flex justify="space-between" align="center" gap={2}>
          <Heading size="sm" color="brand.900">{product.name}</Heading>
          <Text fontWeight="bold" color="brand.600" whiteSpace="nowrap">${product.price}</Text>
        </Flex>
        <Button mt={4} w="100%" colorScheme="brand" size="sm" onClick={handleAdd}>
          Add to basket
        </Button>
      </Box>
    </Box>
  );
};

export default ProductCard;
