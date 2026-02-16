import { ReactNode } from "react";
import { Popover, Portal } from "@chakra-ui/react";

type RootProps = Popover.RootProps;

type ContentProps = Popover.ContentProps & {
  children: ReactNode;
};

export const CustomPopover = {
  Root({ children, ...props }: RootProps) {
    return <Popover.Root {...props}>{children}</Popover.Root>;
  },

  Trigger: Popover.Trigger,

  Content({ children, ...props }: ContentProps) {
    return (
      <Portal>
        <Popover.Positioner>
          <Popover.Content {...props}>
            <Popover.Arrow />
            <Popover.Body>{children}</Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    );
  },
};
