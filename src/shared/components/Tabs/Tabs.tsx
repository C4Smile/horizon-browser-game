import { useTranslation } from "react-i18next";
import { Button } from "@sito/ui";

// types
import { TabsProps } from "./types";

/**
 * Tabs
 * @param props - Props
 * @returns Tabs component
 */
function Tabs(props: TabsProps) {
  const { t } = useTranslation();

  const { tabs, currentTab, onChange } = props;

  // shrink-0: the dialog that hosts the tabs is a column flex box and would
  // squash this row down to its padding
  return (
    <ul className="sticky top-0 z-10 flex shrink-0 gap-4 overflow-x-auto max-w-full bg-ocean pb-1">
      {tabs?.map((tab) => (
        <li key={tab.id}>
          <Button
            type="button"
            variant="text"
            aria-label={t("_accessibility:buttons.openTab.aria", { tab: tab.name })}
            name={tab.name}
            onClick={(e) => onChange(e, tab.id)}
            className={`whitespace-nowrap font-merchant !rounded-none border-x-0 border-t-0 border-b-2 ${
              currentTab === tab.id
                ? "text-light-primary border-light-primary"
                : "text-sail/70 border-transparent hover:text-sail"
            }`}
          >
            {tab.name}
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tabs;
