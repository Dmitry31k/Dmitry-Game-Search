import { Input, InputGroup } from "@chakra-ui/react";
import { useRef } from "react";
import { BsSearch } from "react-icons/bs";

interface Props {
  onSearch: (inputText: string) => void;
}

function SearchField({ onSearch }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (inputRef.current) onSearch(inputRef.current.value);
      }}
    >
      <InputGroup startElement={<BsSearch />}>
        <Input
          ref={inputRef}
          borderRadius={30}
          placeholder="Search games"
          variant="subtle"
        ></Input>
      </InputGroup>
    </form>
  );
}

export default SearchField;
