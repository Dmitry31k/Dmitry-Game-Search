import { HStack } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function GenreItemContainer({ children }: Props) {
  return <HStack paddingY={1.5}>{children}</HStack>;
}

export default GenreItemContainer;
