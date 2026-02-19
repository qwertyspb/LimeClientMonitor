import { Text, TextProps } from "@chakra-ui/react";

type Props = TextProps & React.PropsWithChildren;

export function PageHeader({ children, ...props }: Props) {
  return (
    <Text fontSize={18} fontWeight="semibold" {...props}>
      {children}
    </Text>
  );
}
