import { IconButton } from "@sito/ui";

// types
import { ActionProps } from "./types";
import { Tooltip } from "../Tooltip";

/**
 * Action
 * @param props - Props
 * @returns Action component
 */
function Action(props: ActionProps) {
  const { id, onClick, icon, tooltip, aria } = props;

  return (
    <Tooltip content={tooltip}>
      <IconButton
        id={String(id)}
        onClick={onClick}
        icon={icon}
        aria-label={aria}
        name={tooltip}
        color="primary"
      />
    </Tooltip>
  );
}

export default Action;
