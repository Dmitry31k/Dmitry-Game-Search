import type { Game } from "@/hooks/useGame";
import { Card, HStack, Image, VStack } from "@chakra-ui/react";
import PlatformList from "./PlatformList";
import GameScore from "./GameScore";
import { getCroppedImageUrl } from "@/services/CropImageUrl";
import GameCardContainer from "./GameCardContainer";
import EmojiRating from "./EmojiRating";

interface Props {
  game: Game;
}

function GameCard({ game }: Props) {
  return (
    <GameCardContainer>
      <Card.Root>
        <Image src={getCroppedImageUrl(game.background_image)} />
        <Card.Body>
          <HStack justifyContent="space-between">
            <Card.Title fontSize="2xl">{game.name}</Card.Title>
            <GameScore score={game.metacritic} />
          </HStack>
          <EmojiRating rating={game.rating_top} />
        </Card.Body>
        <Card.Footer>
          <PlatformList
            platforms={game.parent_platforms.map(
              (platform) => platform.platform,
            )}
          />
        </Card.Footer>
      </Card.Root>
    </GameCardContainer>
  );
}

export default GameCard;
