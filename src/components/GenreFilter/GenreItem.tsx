import { Button, Image } from "@chakra-ui/react";
import GenreItemContainer from "./GenreItemContainer";
import { getCroppedImageUrl } from "@/services/CropImageUrl";
import type { Genre } from "@/hooks/useGenre";

interface Props {
  genre: Genre;
  onSelectedGenre: (genre: Genre) => void;
  isHighlighted?: boolean;
}

function GenreItem({ genre, onSelectedGenre, isHighlighted = false }: Props) {
  return (
    <GenreItemContainer>
      <Image
        src={getCroppedImageUrl(genre.image_background)}
        boxSize={9}
        borderRadius={8}
        objectFit="cover"
      />
      <Button
        fontSize="lg"
        variant={isHighlighted ? "solid" : "ghost"}
        onClick={() => onSelectedGenre(genre)}
      >
        {genre.name}
      </Button>
    </GenreItemContainer>
  );
}

export default GenreItem;
