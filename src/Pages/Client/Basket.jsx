import React from "react";
import { Link } from "react-router-dom";
import {
  Container, Heading, Text, Button, Flex, Image, Box, IconButton, HStack, Divider, Stack,
} from "@chakra-ui/react";
import { AddIcon, MinusIcon, DeleteIcon } from "@chakra-ui/icons";
import { useBasket, money } from "../../basket";

const Basket = () => {
  const { items, setQty, remove, clear, total } = useBasket();

  if (items.length === 0) {
    return (
      <Container maxW="3xl" py={16} textAlign="center">
        <Heading mb={4}>Your basket is empty</Heading>
        <Text mb={8} color="gray.600">Add some products and they will show up here.</Text>
        <Button as={Link} to="/products" colorScheme="brand">Browse products</Button>
      </Container>
    );
  }

  return (
    <Container maxW="4xl" py={10}>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading>Basket</Heading>
        <Button variant="ghost" colorScheme="red" size="sm" onClick={clear}>Clear basket</Button>
      </Flex>

      <Stack spacing={4}>
        {items.map((item) => (
          <Flex key={item.id} bg="white" borderWidth="1px" borderRadius="lg" p={4} align="center" gap={4} wrap="wrap">
            <Image src={item.image} alt={item.name} boxSize="80px" objectFit="cover" borderRadius="md" />
            <Box flex="1" minW="150px">
              <Heading size="sm">{item.name}</Heading>
              <Text color="gray.600">{money(item.price)} each</Text>
            </Box>
            <HStack>
              <IconButton size="sm" icon={<MinusIcon />} aria-label="Decrease quantity" onClick={() => setQty(item.id, item.qty - 1)} />
              <Text w="30px" textAlign="center" fontWeight="bold">{item.qty}</Text>
              <IconButton size="sm" icon={<AddIcon />} aria-label="Increase quantity" onClick={() => setQty(item.id, item.qty + 1)} />
            </HStack>
            <Text w="80px" textAlign="right" fontWeight="bold">{money(item.price * item.qty)}</Text>
            <IconButton size="sm" variant="ghost" colorScheme="red" icon={<DeleteIcon />} aria-label={`Remove ${item.name}`} onClick={() => remove(item.id)} />
          </Flex>
        ))}
      </Stack>

      <Divider my={6} />

      <Flex justify="space-between" align="center" wrap="wrap" gap={4}>
        <Heading size="md">Total: {money(total)}</Heading>
        <HStack>
          <Button as={Link} to="/products" variant="outline">Continue shopping</Button>
          <Button as={Link} to="/checkout" colorScheme="brand">Proceed to checkout</Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Basket;
