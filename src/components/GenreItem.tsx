import { Button, Image, Text } from "@chakra-ui/react";
import GenreItemContainer from "./GenreItemContainer";
import { getCroppedImageUrl } from "@/services/CropImageUrl";
import type { Genre } from "@/hooks/useGenre";

interface Props {
  genre: Genre;
  onSelectedGenre: (genre: Genre) => void;
}

function GenreItem({ genre, onSelectedGenre }: Props) {
  return (
    <GenreItemContainer>
      <Image
        src={getCroppedImageUrl(genre.image_background)}
        boxSize={9}
        borderRadius={8}
      />
      <Button
        fontSize="lg"
        variant="ghost"
        onClick={() => onSelectedGenre(genre)}
      >
        {genre.name}
      </Button>
    </GenreItemContainer>
  );
}

export default GenreItem;
