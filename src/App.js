import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/Logout/Logout.jsx";
import New from "./pages/new/New";
import List from "./pages/list/List";
import Single from "./pages/single/Single";
import { userInputs , productInputs } from "./compenents/formSource";
import "./style/dark.scss"
import { useContext } from "react";
import { DarkModeContext } from "./compenents/context/darkModeContext";
import Order from "./pages/orders/Order";
import Stats from "./pages/stats/Stats";
import Delivery from "./pages/delivery/Delivery.jsx";
import Notifications from "./pages/notifications/Notifications.jsx";

function App() {
  const {darkMode} = useContext(DarkModeContext)
  return (
    <div className={darkMode ? "app dark" : "app"}>
      <BrowserRouter >
        <Routes>
          <Route path="/">
            <Route index element={<Home  />}    />
            <Route path="login" element={<Login />}  />
            <Route path="users">
              <Route index element={<List  />}    />
              <Route path=":userId" element={<Single  />}    />
              <Route path="new" element={<New inputs={userInputs} title="Add New User" />}    />
            </Route>
            <Route path="products">
              <Route index element={<New inputs={productInputs} title="Add New Product"  />}    />
              <Route path=":productId" element={<Single  />}    />
              <Route path="new" element={<New inputs={productInputs} title="Add New Product"  />}    />
            </Route>
            <Route path="orders" element={<Order />}  />
            <Route path="delivery" element={<Delivery />}  />
            <Route path="stats" element={<Stats />}  />
            <Route path="notifications" element={<Notifications />}  />
            <Route path="profile" element={<Single />}  />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
