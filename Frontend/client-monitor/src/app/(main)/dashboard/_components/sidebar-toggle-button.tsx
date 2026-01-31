import { backgroundColor } from "@/constants/design";
import { Button } from "@chakra-ui/react";
import { PanelLeftCloseIcon } from "lucide-react";

export default function SidebarToggleButton() {
  return (
    <Button
      w="100%"
      p={2}
      ml={3}
      borderRadius="md"
      variant="subtle"
      color="gray.500"
    >
      <PanelLeftCloseIcon size={23} />
    </Button>
  );
}
