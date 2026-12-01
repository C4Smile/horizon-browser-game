import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

// providers
import { useHorizonApiClient } from "providers/Api";
import { useAccount } from "providers/Account";
import { useGame } from "providers/Game";

// features
import { Queue, BuildingState, PlayerBuildingDto, buildingStateKey } from "features/buildings";

// utils
import { ReactQueryKeys } from "utils";

// types
import { isHttpFailure } from "lib";

/**
 * The port: what the player has standing, what it earns them a day, and what
 * is being worked on. The panels answer what to build next, this answers what
 * they already own.
 * @returns Game view
 */
const Game = () => {
  const { t } = useTranslation();

  const { account } = useAccount();
  const horizonApiClient = useHorizonApiClient();
  const { buildings = [], buildingProduces = [], resources = [] } = useGame();

  const playerId = account?.horizonUser?.id;

  const playerBuildings = useQuery({
    queryFn: () => horizonApiClient.Building.getMyBuildings(Number(playerId)),
    queryKey: [ReactQueryKeys.Buildings, playerId],
    enabled: !!playerId,
  });

  const playerQueue = useQuery({
    queryFn: () => horizonApiClient.Building.getMyQueue(Number(playerId)),
    queryKey: [ReactQueryKeys.BuildingsQueue, playerId],
    enabled: !!playerId,
  });

  const playerStock = useQuery({
    queryFn: () => horizonApiClient.Resource.getMyResources(Number(playerId)),
    queryKey: [ReactQueryKeys.Resources, playerId],
    enabled: !!playerId,
    refetchInterval: 4000,
  });

  const { data: buildingsData } = playerBuildings;
  const { data: stockData } = playerStock;

  const standing = useMemo<PlayerBuildingDto[]>(() => {
    if (!buildingsData || isHttpFailure(buildingsData)) return [];
    return buildingsData.filter((building) => building.state !== BuildingState.Demolished);
  }, [buildingsData]);

  const income = useMemo(() => {
    if (!stockData || isHttpFailure(stockData)) return [];
    return stockData
      .map((row) => ({
        ...row,
        resource: resources.find((resource) => resource.id === row.resourceId),
      }))
      .filter((row) => row.resource);
  }, [stockData, resources]);

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-8 flex flex-col gap-8">
      <header>
        <h2 className="font-merchant font-bold text-4xl text-light-primary">
          {t("_pages:game.port.title")}
        </h2>
        <p className="mt-1 text-sail/70">{t("_pages:game.port.subtitle")}</p>
      </header>

      <Queue playerQueue={playerQueue} collection="buildings" entity="building" />

      <section>
        <h3 className="font-merchant text-xl text-sail">{t("_pages:game.port.standing")}</h3>
        {standing.length ? (
          <ul className="mt-3 divide-y divide-sail/10">
            {standing.map((mine) => {
              const catalogue = buildings.find((building) => building.id === mine.buildingId);
              return (
                <li key={mine.id} className="py-2 flex items-baseline gap-3">
                  <span className="font-merchant text-lg">{catalogue?.name}</span>
                  <span className="text-sm text-sail/60">
                    {t("_accessibility:labels.level")} {mine.level}
                  </span>
                  <span className="ml-auto text-sm text-light-primary/90">
                    {t(
                      buildingStateKey(
                        mine.state,
                        buildingProduces.some((produces) => produces.entityId === mine.buildingId),
                      ),
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 text-sail/70">{t("_pages:game.port.empty")}</p>
        )}
      </section>

      <section>
        <h3 className="font-merchant text-xl text-sail">{t("_pages:game.port.income")}</h3>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          {income.map((row) => (
            <li key={row.id} className="flex items-baseline gap-2">
              <span className="font-merchant text-lg text-light-primary tabular-nums">
                +{row.currentFactor}
              </span>
              <span className="text-sm text-sail/70">{row.resource?.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
};

export default Game;
