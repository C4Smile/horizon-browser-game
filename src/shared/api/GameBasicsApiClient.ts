// services
import { makeRequest } from "./utils/services";

// utils
import { fromLocal, toLocal } from "utils";

// config
import config from "config";

// types
import { GameBasicsDto } from "lib";
import { HttpFailure } from "lib";
import { LoggedUserDto } from "lib";

/**
 * @class GameBasicsApiClient
 * @description GameBasicsApiClient
 */
export class GameBasicsApiClient {
  /**
   * @description Get game data
   * @returns Result list
   */
  async gameData(): Promise<GameBasicsDto | HttpFailure> {
    const { data, error, status } = await makeRequest<GameBasicsDto>(`game`, "GET", null, {
      Authorization: "Bearer " + fromLocal<LoggedUserDto>(config.user, "object")?.token,
    });
    if (error !== null) return { status, error: { message: error.message } };

    // saving game data
    toLocal(config.hash, data);
    return data;
  }
}
