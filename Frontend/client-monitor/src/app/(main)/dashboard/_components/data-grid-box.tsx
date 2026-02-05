import { Box, BoxProps } from "@chakra-ui/react";

type Props = BoxProps & React.PropsWithChildren;

export function DataGridBox({ children, ...props }: Props) {
  return (
    <Box maxH="300px" overflowY="auto" overflowX="auto" {...props}>
      {children}
    </Box>
  );
}
