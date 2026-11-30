import { Badge } from "@chakra-ui/react";

interface Props {
  score: number;
}

function GameScore({ score }: Props) {
  const color = score > 75 ? "green" : score > 50 ? "yellow" : "red";
  console.log(color);

  return (
    <Badge
      colorPalette={color}
      fontSize={14}
      paddingY={1}
      paddingX={2}
      borderRadius={5}
    >
      {score}
    </Badge>
  );
}

export default GameScore;
