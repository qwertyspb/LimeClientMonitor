import { Box, HoverCard, Portal, Text } from "@chakra-ui/react";
import { ReactNode } from "react";
import { hoverCardFontFamily } from "@/constants/design/hovercard-design-constants";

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
            <Box>
              <Text fontFamily={hoverCardFontFamily}>{description}</Text>
            </Box>
          </HoverCard.Content>
        </HoverCard.Positioner>
      </Portal>
    </HoverCard.Root>
  );
};
