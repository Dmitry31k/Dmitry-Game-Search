import "./App.css";
import { Grid, GridItem } from "@chakra-ui/react";
import SearchBar from "./components/SearchBar";
import GameGrid from "./components/GameGrid";
import GenreList from "./components/GenreList";

function App() {
  return (
    <>
      <Grid
        templateAreas={{
          base: `"nav" "main"`,
          lg: `"nav nav" "aside main"`,
        }}
        templateColumns={{ base: "1fr", lg: "200px 1fr" }}
      >
        <GridItem area="nav">
          <SearchBar></SearchBar>
        </GridItem>
        <GridItem
          display={{ base: "none", lg: "block" }}
          area="aside"
          paddingX={2}
        >
          <GenreList />
        </GridItem>
        <GridItem area="main">
          <GameGrid />
        </GridItem>
      </Grid>
    </>
  );
}

export default App;
