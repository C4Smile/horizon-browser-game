// types
import { EmptyProps } from "./types";

/**
 * Empty
 *
 * A panel with nothing in it still owes the player an explanation.
 * @param props - Props
 * @returns Empty component
 */
function Empty(props: EmptyProps) {
  const { title, hint } = props;

  return (
    <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center gap-2 px-6">
      <h3 className="font-merchant font-bold text-2xl text-light-primary">{title}</h3>
      <p className="max-w-sm text-sm text-sail/70">{hint}</p>
    </div>
  );
}

export default Empty;
