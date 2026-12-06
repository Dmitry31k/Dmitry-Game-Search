import type { GameQuery } from "@/App";
import { Heading, HStack, Text } from "@chakra-ui/react";

interface Props {
  gameQuery: GameQuery;
}

function GameHeading({ gameQuery }: Props) {
  return (
    <Heading fontSize={40} paddingBottom={6} paddingTop={3}>
      <HStack gap={3}>
        {gameQuery.platform && (
          <Text>{gameQuery.platform.name.toUpperCase()}</Text>
        )}
        {gameQuery.genre && <Text>{gameQuery.genre.name.toUpperCase()}</Text>}
        GAMES
      </HStack>
    </Heading>
  );
}

export default GameHeading;
