import React from "react";
import { Container, Heading, Text, List, ListItem, ListIcon, Link } from "@chakra-ui/react";
import { CheckCircleIcon } from "@chakra-ui/icons";

// Product photos come from Wikimedia Commons; CC BY / CC BY-SA licences require credit.
const CREDITS = [
  { item: "Headphones", author: "www.digitalpush.net", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Sony-WH-1000XM3-kabellose-Bluetooth-Noise-Cancelling-Kopfhoerer.4.jpg" },
  { item: "Smart watch", author: "Crew", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Smartwatch-828786.jpg" },
  { item: "Keyboard", author: "AzureSaturn", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Logitech_G_PRO_TKL_gaming_keyboard_-_English_(United_States)_layout.jpg" },
  { item: "Monitor", author: "Luke Chesser", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Desk_Setup_(Unsplash).jpg" },
  { item: "Speaker", author: "Trougnouf", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:JBL_Flip_3_bluetooth_speaker_(DSCF2653).jpg" },
  { item: "Mouse", author: "Jacek Halicki", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2023_Mysz_komputerowa_Logitech_G903_Lightspeed.jpg" },
];

const About = () => (
  <Container maxW="3xl" py={12}>
    <Heading mb={4} color="brand.900">About this project</Heading>
    <Text mb={4}>
      TechShop is a demo online store with two parts: a public shop and an admin panel.
      Products added or edited in the admin panel appear in the shop straight away.
    </Text>
    <List spacing={2}>
      <ListItem><ListIcon as={CheckCircleIcon} color="brand.500" />Nested routes with React Router (client and admin layouts)</ListItem>
      <ListItem><ListIcon as={CheckCircleIcon} color="brand.500" />Forms with react-hook-form and yup validation (add and edit products)</ListItem>
      <ListItem><ListIcon as={CheckCircleIcon} color="brand.500" />UI built with Chakra UI and a custom colour theme</ListItem>
      <ListItem><ListIcon as={CheckCircleIcon} color="brand.500" />Basket and checkout, data saved in the browser's localStorage</ListItem>
    </List>

    <Heading size="md" mt={10} mb={3} color="brand.900">Photo credits</Heading>
    <List spacing={1} fontSize="sm" color="gray.600">
      {CREDITS.map((c) => (
        <ListItem key={c.item}>
          {c.item}: <Link href={c.url} isExternal color="brand.600">{c.author}</Link>, {c.license}, via Wikimedia Commons
        </ListItem>
      ))}
    </List>
  </Container>
);

export default About;
