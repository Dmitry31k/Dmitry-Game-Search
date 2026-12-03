import useGenre from "@/hooks/useGenre";
import { getCroppedImageUrl } from "@/services/CropImageUrl";
import { HStack, Image, List, Text } from "@chakra-ui/react";

function GenreList() {
  const { data, error, isLoading } = useGenre();

  return (
    <List.Root>
      {data.map((genre) => (
        <List.Item key={genre.id}>
          <HStack paddingY={1.5}>
            <Image
              src={getCroppedImageUrl(genre.image_background)}
              boxSize={9}
              borderRadius={8}
            />
            <Text fontSize="lg">{genre.name}</Text>
          </HStack>
        </List.Item>
      ))}
    </List.Root>
  );
}

export default GenreList;
