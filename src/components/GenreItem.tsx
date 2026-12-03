import { Image, Text } from "@chakra-ui/react";
import GenreItemContainer from "./GenreItemContainer";
import { getCroppedImageUrl } from "@/services/CropImageUrl";
import type { Genre } from "@/hooks/useGenre";

interface Props {
  genre: Genre;
}

function GenreItem({ genre }: Props) {
  return (
    <GenreItemContainer>
      <Image
        src={getCroppedImageUrl(genre.image_background)}
        boxSize={9}
        borderRadius={8}
      />
      <Text fontSize="lg">{genre.name}</Text>
    </GenreItemContainer>
  );
}

export default GenreItem;
