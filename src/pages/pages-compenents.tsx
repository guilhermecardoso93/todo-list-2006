import Container from "../components/container";
import TrashIcon from "../assets/icons/trash.svg?react";
import Badge from "../components/badge";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import Icon from "../components/icon";
import InputCheckBox from "../components/input-check";
import InputText from "../components/input-txt";
import Skeleton from "../components/skeleton";
import Text from "../components/text";
import { Outlet } from "react-router";

export default function PageCompenents() {
  return (
    <Container>
      <main>
        <Outlet />
      </main>
    </Container>
  );
}
