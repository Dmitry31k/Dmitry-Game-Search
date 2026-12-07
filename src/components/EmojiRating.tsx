import { HStack, Image, Text, type ImageProps } from "@chakra-ui/react";

import like from "../assets/like.png";
import neutralFace from "../assets/neutral_face.png";
import starStrack from "../assets/star-struck.png";

interface Props {
  rating: number;
}

function EmojiRating({ rating }: Props) {
  if (rating < 3) return null;

  const ratingToImageMap: { [key: number]: ImageProps } = {
    3: { src: neutralFace, boxSize: "25px" },
    4: { src: like, boxSize: "25px" },
    5: { src: starStrack, boxSize: "25px" },
  };

  return (
    <HStack paddingTop={4}>
      <Text>Players' ratings: </Text>
      <Image {...ratingToImageMap[rating]} />
    </HStack>
  );
}

export default EmojiRating;
