import useGenre from "@/hooks/useGenre";
import { List } from "@chakra-ui/react";
import GenreItem from "./GenreItem";
import GenreSkeleton from "./GenreSkeleton";

function GenreList() {
  const { data, error, isLoading } = useGenre();
  const genreListPlaceholder = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  if (error) return null;
  if (isLoading)
    return (
      <List.Root>
        {genreListPlaceholder.map((id) => (
          <List.Item key={id}>
            <GenreSkeleton />
          </List.Item>
        ))}
      </List.Root>
    );

  return (
    <List.Root>
      {data.map((genre) => (
        <List.Item key={genre.id}>
          <GenreItem genre={genre} />
        </List.Item>
      ))}
    </List.Root>
  );
}

export default GenreList;
