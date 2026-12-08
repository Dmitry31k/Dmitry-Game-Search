import { Grid, GridItem, HStack } from "@chakra-ui/react";
import SearchBar from "./components/SearchBar/SearchBar";
import GameGrid from "./components/GameGrid/GameGrid";
import GenreList from "./components/GenreFilter/GenreList";
import type { Genre } from "./hooks/useGenre";
import { useState } from "react";
import PlatformSelector from "./components/GameGrid/PlatformSelector";
import type { Platform } from "./hooks/useGame";
import SortSelector from "./components/GameGrid/SortSelector";
import "./App.css";
import GameHeading from "./components/GameGrid/GameHeading";

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
  sortOrder: string;
  searchText: string;
}

function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);

  return (
    <>
      <Grid
        templateAreas={{
          base: `"nav" "main"`,
          lg: `"nav nav" "aside main"`,
        }}
        templateColumns={{ base: "1fr", lg: "240px 1fr" }}
      >
        <GridItem area="nav">
          <SearchBar
            onSearch={(searchText) => {
              setGameQuery({ ...gameQuery, searchText });
            }}
          ></SearchBar>
        </GridItem>
        <GridItem
          display={{ base: "none", lg: "block" }}
          area="aside"
          paddingX={2}
        >
          <GenreList
            onSelectedGenre={(genre) => setGameQuery({ ...gameQuery, genre })}
            selectedGenre={gameQuery.genre}
          />
        </GridItem>
        <GridItem area="main">
          <GameHeading gameQuery={gameQuery} />
          <HStack gap={2} paddingY={2} paddingX={4}>
            <PlatformSelector
              onSelectedPlatform={(platform) =>
                setGameQuery({ ...gameQuery, platform })
              }
              selectedPlatform={gameQuery.platform}
            />
            <SortSelector
              onSortOrder={(sortOrder) =>
                setGameQuery({ ...gameQuery, sortOrder })
              }
              currentSortOrder={gameQuery.sortOrder}
            />
          </HStack>
          <GameGrid gameQuery={gameQuery} />
        </GridItem>
      </Grid>
    </>
  );
}

export default App;
