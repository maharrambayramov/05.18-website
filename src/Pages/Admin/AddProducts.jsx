import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Box, Heading, Text, FormControl, FormLabel, FormErrorMessage, Input, Button, VStack, HStack, Image, useToast,
} from "@chakra-ui/react";
import { index as productSchema } from "../../Schema";
import { addProduct, getProduct, updateProduct } from "../../api";
import { useBasket } from "../../basket";

const fields = [
  { name: "name", label: "Name" },
  { name: "price", label: "Price ($)", type: "number" },
  { name: "category", label: "Category" },
  { name: "image", label: "Image URL (optional)" },
];

// One form for both pages: /admin/addproduct and /admin/editproduct/:id
const ProductForm = ({ id }) => {
  const isEdit = id !== undefined;
  const product = isEdit ? getProduct(id) : null;

  const toast = useToast();
  const navigate = useNavigate();
  const { refresh } = useBasket();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(productSchema),
    defaultValues: product
      ? { name: product.name, price: product.price, category: product.category, image: product.image }
      : undefined,
  });
  const imagePreview = watch("image");

  if (isEdit && !product) {
    return (
      <Box bg="white" p={8} borderRadius="lg" shadow="sm" maxW="lg">
        <Heading size="lg" mb={4}>Product not found</Heading>
        <Text mb={6}>It may have been deleted.</Text>
        <Button as={Link} to="/admin/productstable" colorScheme="brand">Back to products</Button>
      </Box>
    );
  }

  const onSubmit = (values) => {
    if (isEdit) {
      updateProduct(id, values);
      refresh();
      toast({ title: "Changes saved", status: "success", duration: 2000 });
    } else {
      addProduct(values);
      toast({ title: "Product added", status: "success", duration: 2000 });
    }
    navigate("/admin/productstable");
  };

  return (
    <Box bg="white" p={8} borderRadius="lg" shadow="sm" maxW="lg">
      <Heading size="lg" mb={6}>{isEdit ? "Edit product" : "Add product"}</Heading>
      {isEdit && imagePreview && (
        <Image src={imagePreview} alt="" h="160px" w="100%" objectFit="cover" borderRadius="md" mb={6} />
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4} align="stretch">
          {fields.map((f) => (
            <FormControl key={f.name} isInvalid={!!errors[f.name]}>
              <FormLabel htmlFor={f.name}>{f.label}</FormLabel>
              <Input id={f.name} type={f.type || "text"} step="any" {...register(f.name)} />
              <FormErrorMessage>{errors[f.name]?.message}</FormErrorMessage>
            </FormControl>
          ))}
          <HStack>
            <Button type="submit" colorScheme="brand" flex={1}>{isEdit ? "Save changes" : "Save"}</Button>
            {isEdit && <Button as={Link} to="/admin/productstable" variant="outline">Cancel</Button>}
          </HStack>
        </VStack>
      </form>
    </Box>
  );
};

// key gives a fresh form (with the right values) for every product id
const AddProducts = () => {
  const { id } = useParams();
  return <ProductForm key={id ?? "new"} id={id} />;
};

export default AddProducts;
