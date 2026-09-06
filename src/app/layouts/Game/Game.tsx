import { Outlet } from "react-router-dom";

// sections
import Header from "./components/Header";
import Footer from "./components/Footer";

// providers
import { ActionPanelProvider } from "providers/ActionPanel";
import { SocketProvider } from "providers/Socket";

/**
 * Game layout
 * @returns Game layout component
 */
const Game = () => {
  return (
    <SocketProvider>
      <ActionPanelProvider>
        <div className="min-h-screen flex flex-col bg-ocean text-sail">
          <Header />

          <main className="screen overflow-y-auto">
            <Outlet />
          </main>
          <Footer />
        </div>
      </ActionPanelProvider>
    </SocketProvider>
  );
};

export default Game;
