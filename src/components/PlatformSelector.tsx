import type { Platform } from "@/hooks/useGame";
import usePlatform from "@/hooks/usePlatform";
import { Box, Button, Menu, Portal } from "@chakra-ui/react";

interface Props {
  onSelectedPlatform: (platform: Platform) => void;
  selectedPlatform: Platform | null;
}

function PlatformSelector({ onSelectedPlatform, selectedPlatform }: Props) {
  const { data, error } = usePlatform();

  if (error) return null;

  return (
    <Box marginX={1}>
      <Menu.Root>
        <Menu.Trigger asChild>
          <Button variant="outline" size="sm">
            {selectedPlatform ? selectedPlatform.name : "Select platform"}
          </Button>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              {data.map((platform) => (
                <Menu.Item
                  value={platform.slug}
                  key={platform.id}
                  onClick={() => onSelectedPlatform(platform)}
                >
                  {platform.name}
                </Menu.Item>
              ))}
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>
    </Box>
  );
}

export default PlatformSelector;
