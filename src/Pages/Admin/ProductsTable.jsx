import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Box, Heading, Table, Thead, Tbody, Tr, Th, Td, TableContainer, Image, Button, Text, HStack } from "@chakra-ui/react";
import { EditIcon } from "@chakra-ui/icons";
import { getProducts, deleteProduct } from "../../api";

const ProductsTable = () => {
  // Load once (the old version re-fetched on every render because useEffect had no dependency array)
  const [products, setProducts] = useState(getProducts);

  const handleDelete = (id) => {
    deleteProduct(id);
    setProducts(getProducts());
  };

  const sorted = [...products].sort((a, b) => a.id - b.id);

  return (
    <Box bg="white" p={6} borderRadius="lg" shadow="sm">
      <Heading size="lg" mb={6}>Products ({products.length})</Heading>
      {sorted.length === 0 ? (
        <Text>No products yet.</Text>
      ) : (
        <TableContainer>
          <Table variant="simple">
            <Thead>
              <Tr><Th>Image</Th><Th>Name</Th><Th>Category</Th><Th isNumeric>Price</Th><Th></Th></Tr>
            </Thead>
            <Tbody>
              {sorted.map((p) => (
                <Tr key={p.id}>
                  <Td><Image src={p.image} alt={p.name} boxSize="50px" objectFit="cover" borderRadius="md" /></Td>
                  <Td>{p.name}</Td>
                  <Td>{p.category}</Td>
                  <Td isNumeric>${p.price}</Td>
                  <Td>
                    <HStack justify="flex-end">
                      <Button as={Link} to={`/admin/editproduct/${p.id}`} size="sm" colorScheme="brand" leftIcon={<EditIcon />}>Edit</Button>
                      <Button size="sm" colorScheme="red" variant="outline" onClick={() => handleDelete(p.id)}>Delete</Button>
                    </HStack>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default ProductsTable;
