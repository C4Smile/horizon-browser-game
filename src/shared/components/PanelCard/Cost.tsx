import { useMemo } from "react";
import { useTranslation } from "react-i18next";

// utils
import { staticUrlPhoto } from "utils";
import { Tooltip } from "../Tooltip";

// types
import { CostProps } from "./types";

/**
 * Cost
 * @param props - Props
 * @returns Cost component
 */
const Cost = (props: CostProps) => {
  const { t } = useTranslation();

  const { resource, level = 0, factor, base, stock } = props;

  const price = useMemo(() => {
    return base + base * (level > 0 ? level + 1 : 1) * factor;
  }, [level, factor, base]);

  // undefined stock means nobody asked whether the player can pay
  const short = stock !== undefined && stock < price;

  return (
    <Tooltip
      content={
        short
          ? t("_game:costs.short", { resource: resource.name, stock: Math.floor(stock) })
          : resource.name
      }
    >
      <span className="flex gap-1.5 items-center">
        <img
          className={`w-4 h-4 object-cover rounded-full ${short ? "opacity-50" : ""}`}
          src={staticUrlPhoto(resource.image)}
          alt={resource.name}
        />
        <span className={`font-merchant text-base ${short ? "text-error-light" : "text-sail"}`}>
          {price}
        </span>
      </span>
    </Tooltip>
  );
};

export default Cost;
