import React from "react";
import { Container, Heading, Text, List, ListItem, ListIcon } from "@chakra-ui/react";
import { CheckCircleIcon } from "@chakra-ui/icons";

const About = () => (
  <Container maxW="3xl" py={12}>
    <Heading mb={4}>About this project</Heading>
    <Text mb={4}>
      TechShop is a demo online store with two parts: a public shop and an admin panel.
      Products added in the admin panel appear in the shop straight away.
    </Text>
    <List spacing={2}>
      <ListItem><ListIcon as={CheckCircleIcon} color="teal.500" />Nested routes with React Router (client and admin layouts)</ListItem>
      <ListItem><ListIcon as={CheckCircleIcon} color="teal.500" />Forms with react-hook-form and yup validation</ListItem>
      <ListItem><ListIcon as={CheckCircleIcon} color="teal.500" />UI built with Chakra UI</ListItem>
      <ListItem><ListIcon as={CheckCircleIcon} color="teal.500" />Data saved in the browser's localStorage</ListItem>
    </List>
  </Container>
);

export default About;
