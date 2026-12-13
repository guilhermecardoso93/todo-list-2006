import TrashIcon from "./assets/icons/trash.svg?react";
import Badge from "./components/badge";
import Button from "./components/button";
import ButtonIcon from "./components/button-icon";
import Icon from "./components/icon";
import InputText from "./components/input-txt";
import Text from "./components/text";

export default function App() {
  return (
    <div className="grid gap-3 p-4">
      <div className="text-red-500">
        <Text as="h1" variant="body-md-bold">
          Hello, Vite!
        </Text>
      </div>

      <div className="bg-red-500 p-10 text-white text-2xl">
        <Icon svg={TrashIcon} width={24} height={24} />

        <Text as="span" variant="body-md">
          Delete
        </Text>
      </div>

      <div className="min-h-screen bg-red-500 p-10">
        <h1 className="text-3xl font-bold text-white">Tailwind funcionando!</h1>
      </div>

      <div>
        <Badge variant="primary" size="sm">
          <Text variant="body-sm-bold">Primary Badge</Text>
        </Badge>
      </div>

      <div>
        <Button variant="primary" size="md" icon={TrashIcon}>
          Tarefa
        </Button>
      </div>

      <div>
        <Button variant="primary" size="md">
          <ButtonIcon icon={TrashIcon} variant="secondary" />
          Excluir tarefa
        </Button>

        <InputText placeholder="Digite uma tarefa..." />

        <InputText placeholder="Campo desabilitado" disabled />
      </div>
    </div>
  );
}
