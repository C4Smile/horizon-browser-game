import { useCallback, useMemo } from "react";
import { useMutation } from "@tanstack/react-query";

// icons
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// components
import QueueRow from "./QueueRow";

// providers
import { queryClient, useHorizonApiClient } from "providers/Api";
import { useAccount } from "providers/Account";

// utils
import { ReactQueryKeys } from "utils";

// types
import { BuildingQueueDto } from "../../lib";
import { isHttpFailure } from "lib";
import { QueueProps } from "./types";

/**
 * Queue
 * @param props - Props
 * @returns Queue component
 */
function Queue(props: QueueProps) {
  const { playerQueue, collection, entity } = props;

  const horizonApiClient = useHorizonApiClient();
  const { account } = useAccount();

  const playerId = account?.horizonUser?.id;

  const drop = useMutation({
    mutationFn: (queueId: number) =>
      horizonApiClient.Building.dropFromQueue(Number(playerId), queueId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [ReactQueryKeys.BuildingsQueue, playerId] });
      await queryClient.invalidateQueries({ queryKey: [ReactQueryKeys.Buildings, playerId] });
    },
  });

  const onDrop = useCallback((queueId: number) => drop.mutate(queueId), [drop]);

  const queue = useMemo<BuildingQueueDto[]>(() => {
    const { data } = playerQueue;
    if (!data || isHttpFailure(data)) return [];
    return data;
  }, [playerQueue]);

  // an empty queue is not news: it would only leave a hole in the screen
  if (!playerQueue?.isLoading && !queue.length) return null;

  return (
    <section id="queue" className="w-full mb-5">
      {playerQueue?.isLoading ? (
        <FontAwesomeIcon icon={faSpinner} />
      ) : (
        <ul className="flex flex-col gap-3 w-full">
          {queue.map((ele, i) => (
            <li key={ele.id} className="w-full">
              <QueueRow
                queue={ele}
                entity={entity}
                active={i === 0}
                collection={collection}
                onDrop={i === 0 ? undefined : onDrop}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Queue;
