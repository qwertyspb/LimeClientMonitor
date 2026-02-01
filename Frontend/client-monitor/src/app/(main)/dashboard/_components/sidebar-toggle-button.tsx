import { Tooltip } from "@/components/ui/tooltip";
import {
  sidebarBorderRadius,
  sidebarHideIconSize,
  sidebarHoverOnBgColor,
  sidebarToggleButtonColor,
} from "@/constants/design/sidebar-design-constants";
import { Button } from "@chakra-ui/react";
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react";

export default function SidebarToggleButton({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  return (
    <Tooltip content={open ? "Свернуть" : "Развернуть"}>
      <Button
        p={2}
        borderRadius={sidebarBorderRadius}
        variant="subtle"
        color={sidebarToggleButtonColor}
        _hover={{ bg: sidebarHoverOnBgColor, color: "white" }}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <PanelLeftCloseIcon size={sidebarHideIconSize} />
        ) : (
          <PanelLeftOpenIcon size={sidebarHideIconSize} />
        )}
      </Button>
    </Tooltip>
  );
}
