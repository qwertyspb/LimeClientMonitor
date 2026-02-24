"use client";

import { Center, Spinner, Theme } from "@chakra-ui/react";
import { useAuth } from "./auth-provider";

export default function Protected({ children }: any) {
  const { initialized, authenticated } = useAuth();

  if (!initialized) {
    return (
      <Center minH="100vh">
        <Spinner size="xl" />
      </Center>
    );
  }

  if (!authenticated) return null;

  return children;
}
