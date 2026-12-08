import { Skeleton, SkeletonText } from "@chakra-ui/react";
import GenreItemContainer from "./GenreItemContainer";

function GenreSkeleton() {
  return (
    <GenreItemContainer>
      <Skeleton borderRadius={8} boxSize={9} />
      <SkeletonText noOfLines={1} height="1.5em" />
    </GenreItemContainer>
  );
}

export default GenreSkeleton;
