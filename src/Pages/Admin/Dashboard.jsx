import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heading, SimpleGrid, Stat, StatLabel, StatNumber, Box, Button, HStack } from "@chakra-ui/react";
import { getProducts } from "../../api";

const Dashboard = () => {
  const [products] = useState(getProducts);
  const total = products.reduce((sum, p) => sum + p.price, 0);
  const categories = new Set(products.map((p) => p.category)).size;
  const avg = products.length ? (total / products.length).toFixed(2) : 0;

  const stats = [
    { label: "Products", value: products.length },
    { label: "Categories", value: categories },
    { label: "Average price", value: `$${avg}` },
    { label: "Stock value", value: `$${total}` },
  ];

  return (
    <>
      <Heading mb={6}>Dashboard</Heading>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={5} mb={8}>
        {stats.map((s) => (
          <Box key={s.label} bg="white" p={5} borderRadius="lg" shadow="sm">
            <Stat>
              <StatLabel>{s.label}</StatLabel>
              <StatNumber>{s.value}</StatNumber>
            </Stat>
          </Box>
        ))}
      </SimpleGrid>
      <HStack>
        <Button as={Link} to="/admin/addproduct" colorScheme="brand">Add product</Button>
        <Button as={Link} to="/admin/productstable">Manage products</Button>
      </HStack>
    </>
  );
};

export default Dashboard;
