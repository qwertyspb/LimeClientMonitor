import { Tooltip } from "@/components/ui/tooltip";
import {
  sidebarBorderRadius,
  sidebarHideIconSize,
  sidebarHoverOnBgColor,
  sidebarToggleButtonColor,
} from "@/constants/design/sidebar-design-constants";
import { Button } from "@chakra-ui/react";
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react";
import { SidebarStorageState } from "../_interfaces/sidebarStorageState";

export default function SidebarToggleButton({
  sidebarState,
  setSidebarState,
}: {
  sidebarState: SidebarStorageState;
  setSidebarState: (state: SidebarStorageState) => void;
}) {
  const onClick: () => void = () => {
    setSidebarState({ ...sidebarState, isOpen: !sidebarState.isOpen });
  };

  return (
    <Tooltip content={sidebarState.isOpen ? "Свернуть" : "Развернуть"}>
      <Button
        p={2}
        borderRadius={sidebarBorderRadius}
        variant="subtle"
        color={sidebarToggleButtonColor}
        _hover={{ bg: sidebarHoverOnBgColor, color: "white" }}
        onClick={() => onClick()}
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
