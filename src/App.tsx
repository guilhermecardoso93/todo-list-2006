import TrashIcon from "./assets/icons/trash.svg?react";
import Badge from "./components/badge";
import Button from "./components/button";
import ButtonIcon from "./components/button-icon";
import Container from "./components/container";
import Icon from "./components/icon";
import InputCheckBox from "./components/input-check";
import InputText from "./components/input-txt";
import Skeleton from "./components/skeleton";
import Text from "./components/text";

export default function App() {
  return (
    <Container>
      <div className="grid gap-3 p-4">
        <div className="text-red-500">
          <Text as="h1" variant="body-md-bold">
            Hello, Vite!
          </Text>
        </div>

        <div className="space-x-2">
          <Badge>G</Badge>
          <Skeleton className="w-96 h-5" />
          <Skeleton className="w-96 h-5" />
          <Skeleton className="w-96 h-5" />
        </div>
      </div>
    </Container>
  );
}
