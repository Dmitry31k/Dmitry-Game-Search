import { Card, Skeleton, SkeletonText } from "@chakra-ui/react";
import GameCardContainer from "./GameCardContainer";

function GameCardSkeleton() {
  return (
    <GameCardContainer>
      <Card.Root>
        <Skeleton height="270px" />
        <Card.Body>
          <SkeletonText />
        </Card.Body>
      </Card.Root>
    </GameCardContainer>
  );
}

export default GameCardSkeleton;
