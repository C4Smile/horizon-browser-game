import { useState, useEffect, useMemo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "@sito/ui";

// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

// providers
import { useGame } from "providers/Game";

// types
import { QueueRowProps } from "./types";

/** mm:ss, the shape a player reads without thinking */
const asClock = (ms: number) => {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

/**
 * QueueRow
 * @param props - Props
 * @returns QueueRow component
 */
function QueueRow(props: QueueRowProps) {
  const { t } = useTranslation();

  const { collection, entity, queue, active, onDrop } = props;

  const { startedAt, endsAt, action } = queue;

  const gameData = useGame();

  const entityData = useMemo(() => {
    const entityId = queue[entity]?.[`${entity}Id`];
    return gameData[collection]?.find((ent) => ent.id === entityId);
  }, [collection, entity, gameData, queue]);

  const [progress, setProgress] = useState(0);
  const [remaining, setRemaining] = useState(0);

  const tick = useCallback(() => {
    const now = Date.now();
    const end = new Date(endsAt).getTime();
    const start = new Date(startedAt).getTime();
    const total = end - start;
    const elapsed = now - start;

    setRemaining(end - now);
    if (elapsed < 0) setProgress(0);
    else if (elapsed > total) setProgress(100);
    else setProgress((elapsed / total) * 100);
  }, [startedAt, endsAt]);

  useEffect(() => {
    // a game day is seconds long: a ten second tick would show a stale bar
    tick();
    if (!active) return;
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [active, tick]);

  return (
    <div className="w-full">
      <div className="flex items-baseline gap-2 text-sm">
        <p className="font-merchant text-base text-sail">{entityData?.name}</p>
        <p className="text-sail/60">{t(`_game:${collection}.actions.${action}`)}</p>
        <p className="ml-auto font-merchant text-light-primary tabular-nums">
          {progress >= 100
            ? t("_game:queue.ready")
            : t("_game:queue.remaining", { time: asClock(remaining) })}
        </p>
        {onDrop ? (
          <IconButton
            variant="text"
            size="sm"
            aria-label={t("_game:queue.drop", { entity: entityData?.name ?? "" })}
            className="!text-sail/60 hover:!text-error"
            onClick={() => onDrop(queue.id)}
            icon={<FontAwesomeIcon icon={faXmark} />}
          />
        ) : null}
      </div>
      <div className="w-full h-1 mt-1 bg-sail/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-light-primary transition-[width] duration-1000 ease-linear motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default QueueRow;
