import { Navigate } from "react-router-dom";

// providers
import { useAccount } from "providers/Account";

// pages
import { findPath, pageId } from "pages/sitemap";

/**
 * Home
 * @returns the game when there is a session, the sign in screen otherwise
 */
const Home = () => {
  const { account } = useAccount();

  return <Navigate replace to={findPath(account.user ? pageId.dashboard : pageId.signIn)} />;
};

export default Home;
