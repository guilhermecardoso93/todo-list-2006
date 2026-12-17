import React from "react";

import Card from "../components/card";
import Text from "../components/text";
import InputCheckBox from "../components/input-check";
import ButtonIcon from "../components/button-icon";
import InputText from "../components/input-txt";

import TrashIcon from "../assets/icons/trash.svg?react";
import PencilIcon from "../assets/icons/pencil.svg?react";
import XIcon from "../assets/icons/x.svg?react";
import CheckIcon from "../assets/icons/check.svg?react";

export default function TaskItem() {
  const [isEditing, setIsEditing] = React.useState(false);

  function handleEditTask() {
    setIsEditing(true);
  }
  function handleExitEditTask() {
    setIsEditing(false);
  }

  return (
    <Card size="md" className="flex items-center gap-4">
      {!isEditing ? (
        <>
          <InputCheckBox />

          <Text className="flex-1">Fazer compras da Semana</Text>

          <div className="flex gap-1">
            <ButtonIcon icon={TrashIcon} />
            <ButtonIcon icon={PencilIcon} onClick={handleEditTask} />
          </div>
        </>
      ) : (
        <>
          <InputText className="flex-1" />
          <div className="flex gap-1">
            <ButtonIcon
              icon={XIcon}
              onClick={handleExitEditTask}
              variant="secondary"
            />
            <ButtonIcon
              icon={CheckIcon}
              onClick={() => setIsEditing(false)}
              variant="primary"
            />
          </div>
        </>
      )}
    </Card>
  );
}
