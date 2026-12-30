import { Rodape as RodapeLanding } from "@/components/landing/rodape";
import { cliente, linksDoCliente } from "./cliente";

export function Rodape() {
  return <RodapeLanding cliente={cliente} links={linksDoCliente} />;
}
