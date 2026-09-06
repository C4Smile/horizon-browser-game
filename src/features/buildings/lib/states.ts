import { BuildingState } from "./BuildingEnums";

/**
 * What a standing building is doing depends on whether it produces anything:
 * a sawmill harvests every game day, a shipyard only stands there until it has
 * orders of its own.
 * @param state - the building's state
 * @param produces - whether the catalogue gives it a production row
 * @returns the i18n key for the label
 */
export const buildingStateKey = (state: BuildingState, produces: boolean) =>
  state === BuildingState.Working && produces
    ? "_game:buildings.states.producing"
    : `_game:buildings.states.${state}`;
