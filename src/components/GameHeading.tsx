import type { GameQuery } from "@/App";
import { Heading } from "@chakra-ui/react";

interface Props {
  gameQuery: GameQuery;
}

function GameHeading({ gameQuery }: Props) {
  const platform = gameQuery.platform?.name.toUpperCase();
  const genre = gameQuery.genre?.name.toUpperCase();

  return (
    <Heading fontSize={40} paddingBottom={6} paddingTop={3} paddingLeft={4}>
      {[platform, genre, "GAMES"].join(" ")}
    </Heading>
  );
}

export default GameHeading;
