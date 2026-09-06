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
    <ul className="flex shrink-0 gap-4 overflow-x-auto max-w-full pb-1">
      {tabs?.map((tab) => (
        <li key={tab.id}>
          <Button
            type="button"
            variant="text"
            aria-label={t("_accessibility:buttons.openTab.aria", { tab: tab.name })}
            name={tab.name}
            onClick={(e) => onChange(e, tab.id)}
            className={`whitespace-nowrap ${currentTab === tab.id ? "text-light-primary" : "text-white"}`}
          >
            {tab.name}
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tabs;
