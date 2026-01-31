import {
  sidebarBorderRadius,
  sidebarHideIconSize,
  sidebarHoverOnBgColor,
} from "@/constants/design/sidebar-design-constants";
import { Button } from "@chakra-ui/react";
import { PanelLeftCloseIcon } from "lucide-react";

export default function SidebarToggleButton({
  collapsed,
}: {
  collapsed: boolean;
}) {
  return (
    <Button
      p={2}
      borderRadius={sidebarBorderRadius}
      variant="subtle"
      color="gray.500"
      _hover={{ bg: sidebarHoverOnBgColor, color: "white" }}
    >
      <PanelLeftCloseIcon size={sidebarHideIconSize} />
    </Button>
  );
}
