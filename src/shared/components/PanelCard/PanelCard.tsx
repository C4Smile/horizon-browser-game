// utils
import { staticUrlPhoto } from "utils";

// components
import Action from "./Action";
import Cost from "./Cost";

// types
import { PanelCardProps } from "./types";

/**
 * PanelCard
 *
 * Reads like a line in a cargo ledger: what the building is on top, a rule,
 * and what it costs below, with the orders that spend it alongside.
 * @param props - Props
 * @returns PanelCard component
 */
function PanelCard(props: PanelCardProps) {
  const {
    actions = [],
    name,
    description,
    id,
    image,
    costs,
    state,
    level,
    realLevel,
    stock,
    duration,
    requirements = [],
  } = props;

  const orders = actions.filter((action) => !action.hidden);

  return (
    <article id={String(id)} className="flex gap-4">
      <img
        src={staticUrlPhoto(image)}
        alt={name}
        width={144}
        height={144}
        className="w-32 h-32 shrink-0 object-cover rounded"
      />
      <section className="flex flex-col flex-1 min-w-0">
        <header className="flex items-baseline gap-3">
          <h4 className="font-merchant font-bold text-2xl leading-none text-sail truncate">
            {name}
          </h4>
          {level || state ? (
            <p className="ml-auto shrink-0 flex items-baseline gap-2 text-xs">
              <span className="text-sail/60">{level}</span>
              {state ? <span className="text-light-primary/90">{state}</span> : null}
            </p>
          ) : null}
        </header>

        <div
          className="mt-2 text-sm leading-snug text-sail/70 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        {requirements.length ? (
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-error-light">
            {requirements.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        ) : null}

        <div className="mt-3 pt-3 border-t border-light-primary/25 flex items-center gap-x-5 gap-y-2 flex-wrap">
          <ul className="flex items-center gap-4">
            {costs?.map((cost) => (
              <li key={cost.id}>
                <Cost {...cost} level={realLevel} stock={stock?.[cost.resourceId]} />
              </li>
            ))}
            {duration ? <li className="text-xs text-sail/50">{duration}</li> : null}
          </ul>
          {orders.length ? (
            <ul className="ml-auto flex gap-1">
              {orders.map((action) => (
                <li key={action.id}>
                  <Action {...action} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
    </article>
  );
}

export default PanelCard;
