// assets
import logo from "assets/logo.svg";

// types
import { LogoProps } from "./types";

/**
 * Logo component
 * @param props - Component props
 * @returns Logo component
 */
function Logo(props: LogoProps) {
  const { className } = props;

  return <img src={logo} alt="Horizon" className={className} />;
}

export default Logo;
