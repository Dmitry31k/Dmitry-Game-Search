import { Button, Menu, Portal } from "@chakra-ui/react";

interface Props {
  onSortOrder: (order: string) => void;
  currentSortOrder: string;
}

function SortSelector({ onSortOrder, currentSortOrder }: Props) {
  const sortingOrder = [
    { value: "", name: "Relevance" },
    { value: "-added", name: "Date added" },
    { value: "name", name: "Name" },
    { value: "-released", name: "Release year" },
    { value: "-metacritic", name: "Metacritic score" },
    { value: "-rating", name: "Rating" },
  ];

  const toShowOrderName = sortingOrder.find(
    (order) => order.value === currentSortOrder,
  );

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm">
          Sort by: {toShowOrderName?.name ? toShowOrderName?.name : "Relevance"}
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {sortingOrder.map((order) => (
              <Menu.Item
                value={order.value}
                key={order.name}
                onClick={() => onSortOrder(order.value)}
              >
                {order.name}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}

export default SortSelector;
