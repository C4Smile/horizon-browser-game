import { MouseEventHandler, ReactNode } from "react";

// types
import { GameResourceDto, GameResourceRelationshipDto } from "lib";

export type PanelProps = {
  children: ReactNode;
  id?: string;
};

export type ActionProps = {
  id: number | string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  icon: ReactNode;
  tooltip: string;
  aria: string;
  hidden?: boolean;
  /** offered but out of reach: the tooltip says why */
  disabled?: boolean;
};

/** A cost row already linked with the resource it spends. */
export type LinkedCostDto = GameResourceRelationshipDto & {
  resource: GameResourceDto;
};

export type CostProps = LinkedCostDto & {
  /** Level the entity currently sits at, drives the cost multiplier. */
  level?: number;
  /** What the player holds of this resource, to mark a price they cannot meet. */
  stock?: number;
};

export type PanelCardProps = {
  id: number | string;
  name: string;
  description: string;
  image: string;
  actions?: ActionProps[];
  costs?: LinkedCostDto[];
  /** Already translated, e.g. `Working`. */
  state?: string;
  /** Already translated, e.g. `Level 3`. */
  level?: string;
  realLevel?: number;
  /** The player's stock keyed by resource id, to mark prices out of reach. */
  stock?: Record<number, number>;
  /** Game days the order takes, already translated. */
  duration?: string;
  /** What the player is missing before this can be ordered, already translated. */
  requirements?: string[];
};
