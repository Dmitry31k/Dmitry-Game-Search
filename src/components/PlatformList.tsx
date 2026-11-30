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
  platform: Platform[];
}

function PlatformList({ platform }: Props) {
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
      {platform.map((platform) => (
        <Icon as={iconMap[platform.slug]} color="gray.400" />
      ))}
    </HStack>
  );
}

export default PlatformList;
