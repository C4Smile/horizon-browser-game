import { IconButton } from "@sito/ui";

// providers
import { useActionPanel } from "providers/ActionPanel";
import { Tooltip } from "components/Tooltip";

// types
import { ToolbarActionProps } from "./types";

/**
 * ToolbarAction
 * @param props - Props
 * @returns ToolbarAction component
 */
const ToolbarAction = (props: ToolbarActionProps) => {
  const { image, tooltip, name, aria, id } = props;

  const { setShowPanel } = useActionPanel();

  return (
    <Tooltip content={tooltip}>
      <IconButton
        id={id}
        type="button"
        onClick={() => setShowPanel(id)}
        aria-label={aria}
        variant="text"
        size="lg"
        icon={<img className="w-8 h-8 rounded-lg object-cover" src={image} alt={name} />}
      />
    </Tooltip>
  );
};

export default ToolbarAction;
