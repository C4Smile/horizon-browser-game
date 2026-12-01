// base
import { BaseApiClient } from "api";

// types
import { GameBuildingTypeDto } from "lib";

/**
 * @class BuildingTypeApiClient
 * @description BuildingTypeApiClient
 */
export class BuildingTypeApiClient extends BaseApiClient<GameBuildingTypeDto> {
  /**
   * create base api client
   */
  constructor() {
    super();
    this.baseUrl = "buildingTypes";
  }
}
