import type { Platform } from "@/hooks/useGame";
import { HStack, Icon } from "@chakra-ui/react";
import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaAndroid,
  FaGlobe,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { BsNintendoSwitch } from "react-icons/bs";
import { PiLinuxLogoFill } from "react-icons/pi";
import type { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}

function PlatformList({ platforms }: Props) {
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    mac: FaApple,
    linux: PiLinuxLogoFill,
    android: FaAndroid,
    web: FaGlobe,
    ios: MdPhoneIphone,
    nintendo: BsNintendoSwitch,
  };

  return (
    <HStack marginTop={2}>
      {platforms.map(
        (platform) =>
          iconMap[platform.slug] && (
            <Icon
              as={iconMap[platform.slug]}
              color="gray.400"
              key={platform.id}
            />
          ),
      )}
    </HStack>
  );
}

export default PlatformList;
