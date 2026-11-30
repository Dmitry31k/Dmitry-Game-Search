import type { Game } from "@/hooks/useGame";
import { Card, Image } from "@chakra-ui/react";
import PlatformList from "./PlatformList";

interface Props {
  game: Game;
}

function GameCard({ game }: Props) {
  return (
    <Card.Root borderRadius={10} overflow="hidden">
      <Image src={game.background_image} />
      <Card.Body>
        <Card.Title fontSize="2xl">{game.name}</Card.Title>
        <Card.Footer>
          <PlatformList
            platform={game.parent_platforms.map(
              (platform) => platform.platform,
            )}
          />
        </Card.Footer>
      </Card.Body>
    </Card.Root>
  );
}

export default GameCard;
