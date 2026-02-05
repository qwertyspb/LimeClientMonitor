import { Tooltip } from "@/components/ui/tooltip";
import {
  sidebarBorderRadius,
  sidebarHideIconSize,
  sidebarHoverOnBgColor,
  sidebarToggleButtonColor,
} from "@/constants/design/sidebar-design-constants";
import { Button } from "@chakra-ui/react";
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react";
import { SidebarState } from "../_interfaces/sidebarState";

export default function SidebarToggleButton({
  sidebarState,
  setSidebarState,
}: {
  sidebarState: SidebarState;
  setSidebarState: (state: SidebarState) => void;
}) {
  return (
    <Tooltip content={sidebarState.isOpen ? "Свернуть" : "Развернуть"}>
      <Button
        p={2}
        borderRadius={sidebarBorderRadius}
        variant="subtle"
        color={sidebarToggleButtonColor}
        _hover={{ bg: sidebarHoverOnBgColor, color: "white" }}
        onClick={() =>
          setSidebarState({ ...sidebarState, isOpen: !sidebarState.isOpen })
        }
      >
        {sidebarState.isOpen ? (
          <PanelLeftCloseIcon size={sidebarHideIconSize} />
        ) : (
          <PanelLeftOpenIcon size={sidebarHideIconSize} />
        )}
      </Button>
    </Tooltip>
  );
}
