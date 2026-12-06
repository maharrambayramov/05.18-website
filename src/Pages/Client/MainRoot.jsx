import React from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import Header from "../../Components/Client/Header";

const MainRoot = () => (
  <Box minH="100vh" bg="gray.50">
    <Header />
    <Outlet />
  </Box>
);

export default MainRoot;
