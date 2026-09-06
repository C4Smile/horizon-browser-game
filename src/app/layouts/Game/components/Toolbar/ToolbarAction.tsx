import { Button } from "@sito/ui";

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
      <Button
        id={id}
        type="button"
        onClick={() => setShowPanel(id)}
        aria-label={aria}
        variant="text"
        className="!p-1"
      >
        {/* a Button rather than an IconButton: that one squares the art into
            its icon box and crops the wider pieces */}
        <img className="h-10 w-auto rounded-lg" src={image} alt={name} />
      </Button>
    </Tooltip>
  );
};

export default ToolbarAction;
