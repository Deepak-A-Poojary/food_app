import * as React from "react";

import { UserProvider, useUser } from "./src/context/userContext";
import AuthNavigation from "./src/Navigators/Stacks/AuthStack";
import HomeNavigation from "./src/Navigators/Stacks/HomeStack";

const RootNavigation = () => {
  const { userData } = useUser();

  return userData.userLoggedIn ? <HomeNavigation /> : <AuthNavigation />;
};

export default function App() {
  return (
    <UserProvider>
      <RootNavigation />
    </UserProvider>
  );
}
