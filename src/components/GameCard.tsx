import type { Game } from "@/hooks/useGame";
import { Card, HStack, Image } from "@chakra-ui/react";
import PlatformList from "./PlatformList";
import GameScore from "./GameScore";
import { getCroppedImageUrl } from "@/services/CropImageUrl";

interface Props {
  game: Game;
}

function GameCard({ game }: Props) {
  return (
    <Card.Root borderRadius={10} overflow="hidden">
      <Image src={getCroppedImageUrl(game.background_image)} />
      <Card.Body>
        <HStack justifyContent="space-between">
          <Card.Title fontSize="2xl">{game.name}</Card.Title>
          <GameScore score={game.metacritic} />
        </HStack>
      </Card.Body>
      <Card.Footer>
        <PlatformList
          platforms={game.parent_platforms.map((platform) => platform.platform)}
        />
      </Card.Footer>
    </Card.Root>
  );
}

export default GameCard;
