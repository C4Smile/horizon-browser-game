// services
import { makeRequest } from "api";

// base
import { BaseApiClient } from "api";

// types
import { GameResourceDto } from "lib";
import { HttpFailure } from "lib";
import { PlayerResourceDto } from "../lib";

/**
 * @class ResourceApiClient
 * @description ResourceApiClient
 */
export class ResourceApiClient extends BaseApiClient<GameResourceDto> {
  gameResources: GameResourceDto[] | null = null;
  playerResources: PlayerResourceDto[] | null = null;

  /**
   * create base api client
   */
  constructor() {
    super();
    this.baseUrl = "player/resources";
  }

  /**
   * @param userId - player id
   * @returns the player stock
   */
  async getMyResources(userId: number): Promise<PlayerResourceDto[] | HttpFailure> {
    const { data, error, status } = await makeRequest<PlayerResourceDto[]>(
      `${this.baseUrl}/${userId}`,
      "GET",
      null,
      this.authHeaders(),
    );
    if (error !== null) return { status, error: { message: error.message } };

    return data;
  }
}
