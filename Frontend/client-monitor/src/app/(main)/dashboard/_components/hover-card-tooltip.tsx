import { Box, HoverCard, Link, Portal } from "@chakra-ui/react";
import { ReactNode } from "react";

type HoverCardTooltipProps = {
  description: string;
  children: ReactNode;
};

export const HoverCardTooltip = ({
  description,
  children,
}: HoverCardTooltipProps) => {
  return (
    <HoverCard.Root
      size="sm"
      openDelay={600}
      closeDelay={100}
      positioning={{ placement: "right-end" }}
    >
      <HoverCard.Trigger asChild>{children}</HoverCard.Trigger>
      <Portal>
        <HoverCard.Positioner>
          <HoverCard.Content maxWidth="240px">
            <HoverCard.Arrow />
            <Box>{description}</Box>
          </HoverCard.Content>
        </HoverCard.Positioner>
      </Portal>
    </HoverCard.Root>
  );
};
