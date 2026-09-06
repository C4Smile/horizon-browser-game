import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Spinner } from "@sito/ui";

// components
import { Logo } from "components/Logo";

// types
import { SplashScreenProps } from "./types";

/**
 * SplashScreen component
 * @param props - Component props
 * @returns SplashScreen component
 */
export default function SplashScreen(props: SplashScreenProps) {
  const { visible } = props;

  const { t } = useTranslation();

  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoader(true);
    }, 2000);
  }, []);

  return (
    <div
      className={`bg-white w-full h-screen fixed top-0 left-0 z-50 transition-opacity duration-500 ease-in-out ${visible ? "opacity-100" : "opacity-0 pointer-events-none"} flex items-center justify-center flex-col`}
    >
      <Logo className={`w-20 h-20`} />
      <div
        className={`transition duration-300 ease-in-out ${loader ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
      >
        <Spinner className="text-primary text-4xl mt-4" label={t("_accessibility:labels.loading")} />
      </div>
    </div>
  );
}
