import { memo, useMemo } from "react";

// providers
import { useGame } from "providers/Game";
import { Tooltip } from "components/Tooltip";

// utils
import { staticUrlPhoto } from "utils";

// types
import { ResourceProps } from "./types";

/**
 * Resource
 * @param props - Props
 * @returns Resource component
 */
const Resource = (props: ResourceProps) => {
  const { resources } = useGame();

  const { resourceId, inStock, maxCapacity } = props;

  const resourceData = useMemo(
    () => resources?.find((res) => res.id === resourceId),
    [resources, resourceId],
  );

  // a hold that is full stops earning: the bar says so without a hover
  const fill = Math.min(100, (inStock / (maxCapacity || 1)) * 100);
  const full = fill >= 100;

  const tooltip = useMemo(() => {
    return `${resourceData?.name ?? ""} ${inStock} / ${maxCapacity}`;
  }, [inStock, maxCapacity, resourceData]);

  return (
    <Tooltip content={tooltip}>
      <div className="flex flex-col items-center justify-center w-12">
        <img
          className="w-8 h-8 rounded-lg object-cover"
          src={staticUrlPhoto(resourceData?.image ?? "")}
          alt={resourceData?.name}
        />
        <p className={`font-merchant tabular-nums ${full ? "text-error-light" : "text-light-primary"}`}>
          {Math.floor(inStock)}
        </p>
        <span className="w-full h-0.5 bg-sail/20 rounded-full overflow-hidden">
          <span
            className={`block h-full ${full ? "bg-error" : "bg-light-primary"}`}
            style={{ width: `${fill}%` }}
          />
        </span>
      </div>
    </Tooltip>
  );
};

export default memo(Resource);
