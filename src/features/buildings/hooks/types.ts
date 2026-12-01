import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

// types
import { BuildingQueueActions } from "../lib";
import { GameBuildingDto } from "lib";
import { ActionProps } from "components/PanelCard";

export type UseEnqueueActionProps = {
  userId?: number;
  buildingAction: BuildingQueueActions;
  icon: IconDefinition;
  /** i18n key, not a translated string: it carries a {{building}} placeholder
   * that only the row being rendered can fill */
  ariaKey: string;
  tooltip: string;
};

export type UseEnqueueActionResult = {
  action: (row: GameBuildingDto, hidden?: boolean, disabled?: boolean) => ActionProps;
};
