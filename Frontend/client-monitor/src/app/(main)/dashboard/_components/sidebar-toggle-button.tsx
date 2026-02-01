import { Tooltip } from "@/components/ui/tooltip";
import {
  sidebarBorderRadius,
  sidebarHideIconSize,
  sidebarHoverOnBgColor,
  sidebarToggleButtonColor,
} from "@/constants/design/sidebar-design-constants";
import { sidebarStorageKey } from "@/constants/design/storage-constants";
import { Button } from "@chakra-ui/react";
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react";
import { SidebarStorageState } from "../_interfaces/sidebarStorageState";

export default function SidebarToggleButton({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const onClick: (newState: boolean) => void = (newState) => {
    const sidebarStorageState: SidebarStorageState = { isOpen: newState };
    localStorage.setItem(
      sidebarStorageKey,
      JSON.stringify(sidebarStorageState),
    );

    setOpen(newState);
  };

  return (
    <Tooltip content={open ? "Свернуть" : "Развернуть"}>
      <Button
        p={2}
        borderRadius={sidebarBorderRadius}
        variant="subtle"
        color={sidebarToggleButtonColor}
        _hover={{ bg: sidebarHoverOnBgColor, color: "white" }}
        onClick={() => onClick(!open)}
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
