import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { Box, Heading, FormControl, FormLabel, FormErrorMessage, Input, Button, VStack, useToast } from "@chakra-ui/react";
import { index as productSchema } from "../../Schema";
import { addProduct } from "../../api";

const fields = [
  { name: "name", label: "Name" },
  { name: "price", label: "Price ($)", type: "number" },
  { name: "category", label: "Category" },
  { name: "image", label: "Image URL (optional)" },
];

const AddProducts = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(productSchema) });

  const onSubmit = (values) => {
    addProduct(values);
    toast({ title: "Product added", status: "success", duration: 2000 });
    navigate("/admin/productstable");
  };

  return (
    <Box bg="white" p={8} borderRadius="lg" shadow="sm" maxW="lg">
      <Heading size="lg" mb={6}>Add product</Heading>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4} align="stretch">
          {fields.map((f) => (
            <FormControl key={f.name} isInvalid={!!errors[f.name]}>
              <FormLabel htmlFor={f.name}>{f.label}</FormLabel>
              <Input id={f.name} type={f.type || "text"} step="any" {...register(f.name)} />
              <FormErrorMessage>{errors[f.name]?.message}</FormErrorMessage>
            </FormControl>
          ))}
          <Button type="submit" colorScheme="teal">Save</Button>
        </VStack>
      </form>
    </Box>
  );
};

export default AddProducts;
