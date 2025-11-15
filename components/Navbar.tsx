import Link from "next/link";
import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  Flex,
  Box,
  Spacer,
} from "@chakra-ui/react";
import { FcMenu, FcHome, FcAbout } from "react-icons/fc";
import { BsSearch } from "react-icons/bs";
import { FiKey } from "react-icons/fi";

const Navbar = () => {
  return (
    <Flex p="2" borderBottom="1px" borderColor="gray.100">
      <Box fontSize="3xl" color="blue.400" fontWeight="bold">
        <Link href="/">RealTor</Link>
      </Box>
      <Spacer />
      <Box>
        <Menu>
          <MenuButton
            as={IconButton}
            icon={<FcMenu />}
            variant="outline"
            color="red.400"
            aria-label="Navigation Menu"
          />
          <MenuList>
            <Link href="/" passHref legacyBehavior>
              <MenuItem as="a" icon={<FcHome />}>
                Home
              </MenuItem>
            </Link>
            <Link href="/search" passHref legacyBehavior>
              <MenuItem as="a" icon={<BsSearch />}>
                Search
              </MenuItem>
            </Link>
            <Link href="/search?purpose=for-sale" passHref legacyBehavior>
              <MenuItem as="a" icon={<FcAbout />}>
                Buy Property
              </MenuItem>
            </Link>
            <Link href="/search?purpose=for-rent" passHref legacyBehavior>
              <MenuItem as="a" icon={<FiKey />}>
                Rent Property
              </MenuItem>
            </Link>
          </MenuList>
        </Menu>
      </Box>
    </Flex>
  );
};

export default Navbar;
