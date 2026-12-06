import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  Container, Heading, Text, Button, Flex, Box, Stack, Divider, Input, Textarea,
  FormControl, FormLabel, FormErrorMessage, SimpleGrid, Alert, AlertIcon,
} from "@chakra-ui/react";
import { useBasket, money } from "../../basket";

const schema = yup.object().shape({
  fullName: yup.string().trim().required("Full name is required"),
  email: yup.string().trim().email("Enter a valid email").required("Email is required"),
  phone: yup.string().trim().required("Phone is required"),
  address: yup.string().trim().required("Address is required"),
});

const Checkout = () => {
  const { items, total, clear } = useBasket();
  const [order, setOrder] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  // Demo shop: there is no payment back end, so the order is confirmed on screen
  const onSubmit = (values) => {
    setOrder({ number: Date.now().toString().slice(-6), name: values.fullName, total, count: items.length });
    clear();
  };

  if (order) {
    return (
      <Container maxW="2xl" py={16} textAlign="center">
        <Alert status="success" borderRadius="lg" mb={6} justifyContent="center">
          <AlertIcon />
          Order #{order.number} confirmed
        </Alert>
        <Heading size="lg" mb={4}>Thank you, {order.name}!</Heading>
        <Text mb={8} color="gray.600">
          We received your order ({order.count} product{order.count > 1 ? "s" : ""}, total {money(order.total)}).
        </Text>
        <Button as={Link} to="/products" colorScheme="brand">Back to shop</Button>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container maxW="2xl" py={16} textAlign="center">
        <Heading mb={4}>Nothing to check out</Heading>
        <Text mb={8} color="gray.600">Your basket is empty.</Text>
        <Button as={Link} to="/products" colorScheme="brand">Browse products</Button>
      </Container>
    );
  }

  return (
    <Container maxW="5xl" py={10}>
      <Heading mb={6}>Checkout</Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        <Box as="form" onSubmit={handleSubmit(onSubmit)} bg="white" p={6} borderWidth="1px" borderRadius="lg" noValidate>
          <Heading size="md" mb={4}>Delivery details</Heading>
          <Stack spacing={4}>
            <FormControl isInvalid={!!errors.fullName}>
              <FormLabel>Full name</FormLabel>
              <Input {...register("fullName")} />
              <FormErrorMessage>{errors.fullName?.message}</FormErrorMessage>
            </FormControl>
            <FormControl isInvalid={!!errors.email}>
              <FormLabel>Email</FormLabel>
              <Input type="email" {...register("email")} />
              <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
            </FormControl>
            <FormControl isInvalid={!!errors.phone}>
              <FormLabel>Phone</FormLabel>
              <Input type="tel" {...register("phone")} />
              <FormErrorMessage>{errors.phone?.message}</FormErrorMessage>
            </FormControl>
            <FormControl isInvalid={!!errors.address}>
              <FormLabel>Address</FormLabel>
              <Textarea {...register("address")} />
              <FormErrorMessage>{errors.address?.message}</FormErrorMessage>
            </FormControl>
            <Button type="submit" colorScheme="brand" size="lg" isLoading={isSubmitting}>
              Place order ({money(total)})
            </Button>
          </Stack>
        </Box>

        <Box bg="white" p={6} borderWidth="1px" borderRadius="lg" alignSelf="start">
          <Heading size="md" mb={4}>Order summary</Heading>
          <Stack spacing={3}>
            {items.map((item) => (
              <Flex key={item.id} justify="space-between">
                <Text>{item.name} × {item.qty}</Text>
                <Text fontWeight="bold">{money(item.price * item.qty)}</Text>
              </Flex>
            ))}
          </Stack>
          <Divider my={4} />
          <Flex justify="space-between">
            <Heading size="sm">Total</Heading>
            <Heading size="sm">{money(total)}</Heading>
          </Flex>
          <Button as={Link} to="/basket" variant="link" colorScheme="brand" mt={4}>Edit basket</Button>
        </Box>
      </SimpleGrid>
    </Container>
  );
};

export default Checkout;
