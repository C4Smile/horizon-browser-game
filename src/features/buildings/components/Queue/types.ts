import { UseQueryResult } from "@tanstack/react-query";

// types
import { GameCollection, HttpFailure } from "lib";
import { BuildingQueueDto } from "../../lib";

export type QueueProps = {
  playerQueue: UseQueryResult<BuildingQueueDto[] | HttpFailure>;
  collection: GameCollection;
  entity: "building";
};

export type QueueRowProps = {
  queue: BuildingQueueDto;
  collection: GameCollection;
  entity: "building";
  active: boolean;
  /** dropping is only offered while the order is still waiting */
  onDrop?: (queueId: number) => void;
};
