import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/gamepad-joystick.svg";
import ColorModeSwitch from "./ColorModeSwitch";
import SearchField from "./SearchField";

interface Props {
  onSearch: (inputText: string) => void;
}

function SearchBar({ onSearch }: Props) {
  return (
    <HStack padding="3">
      <Image src={logo} boxSize="50px" />
      <SearchField onSearch={onSearch} />
      <ColorModeSwitch />
    </HStack>
  );
}

export default SearchBar;
