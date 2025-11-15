import { Box } from "@chakra-ui/react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      textAlign="center"
      p="5"
      color="gray.500"
      borderTop="1px"
      borderColor="gray.100"
    >
      {currentYear} RealTor, Inc. All rights reserved.
    </Box>
  );
};

export default Footer;
