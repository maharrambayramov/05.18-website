import React from "react";
import { Outlet } from "react-router-dom";
import { Box, Container } from "@chakra-ui/react";
import Header from "../../Components/Admin/Header";

const AdminRoot = () => (
  <Box minH="100vh" bg="brand.50">
    <Header />
    <Container maxW="6xl" py={8}>
      <Outlet />
    </Container>
  </Box>
);

export default AdminRoot;
