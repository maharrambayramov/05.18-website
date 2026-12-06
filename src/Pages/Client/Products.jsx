import React, { useState } from "react";
import { Container, Heading, SimpleGrid, Input, Select, Flex, Text } from "@chakra-ui/react";
import { getProducts } from "../../api";
import ProductCard from "../../Components/Shared/ProductCard";

const Products = () => {
  const [products] = useState(getProducts);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  const categories = [...new Set(products.map((p) => p.category))];
  const [category, setCategory] = useState("");

  const shown = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => !category || p.category === category)
    .sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : sort === "low" ? a.price - b.price : b.price - a.price));

  return (
    <Container maxW="6xl" py={10}>
      <Heading mb={6}>All products</Heading>
      <Flex gap={4} mb={6} wrap="wrap">
        <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} maxW="300px" bg="white" />
        <Select placeholder="All categories" value={category} onChange={(e) => setCategory(e.target.value)} maxW="200px" bg="white">
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
        <Select value={sort} onChange={(e) => setSort(e.target.value)} maxW="200px" bg="white">
          <option value="name">Sort: name</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </Select>
      </Flex>
      {shown.length === 0 ? (
        <Text>No products found.</Text>
      ) : (
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
          {shown.map((p) => <ProductCard key={p.id} product={p} />)}
        </SimpleGrid>
      )}
    </Container>
  );
};

export default Products;
