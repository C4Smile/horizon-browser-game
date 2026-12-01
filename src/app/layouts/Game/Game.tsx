import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

// sections
import Header from "./components/Header";
import Footer from "./components/Footer";

// providers
import { ActionPanelProvider } from "providers/ActionPanel";
import { SocketProvider } from "providers/Socket";
import { useAccount } from "providers/Account";

// pages
import { findPath, pageId } from "pages/sitemap";

/**
 * Game layout
 * @returns Game layout component
 */
const Game = () => {
  const navigate = useNavigate();

  const { account } = useAccount();

  // the session ends when the server turns the token down: the port is not a
  // screen to sit on without one
  useEffect(() => {
    if (!account.user) navigate(findPath(pageId.signIn));
  }, [account, navigate]);

  return (
    <SocketProvider>
      <ActionPanelProvider>
        <div className="h-screen flex flex-col overflow-hidden bg-ocean text-sail">
          <Header />

          <main className="flex-1 min-h-0 overflow-y-auto">
            <Outlet />
          </main>
          <Footer />
        </div>
      </ActionPanelProvider>
    </SocketProvider>
  );
};

export default Game;
