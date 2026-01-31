"use client";

import NextLink from "next/link";
import { ROUTE_DASHBOARD_GENERAL } from "@/constants/routes";
import { Link } from "@chakra-ui/react";
import { HomeIcon } from "lucide-react";

export default function HomeButton() {
  return (
    <NextLink href={ROUTE_DASHBOARD_GENERAL} passHref>
      <Link
        display="block"
        w="100%"
        p={2}
        borderRadius="md"
        _hover={{ textDecoration: "none", bg: "gray.700" }}
      >
        <HomeIcon size={23} />
      </Link>
    </NextLink>
  );
}
