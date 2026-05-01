import { createBrowserRouter } from "react-router";
import Home from "../../pages/Home";
import Games from "../../pages/Games";
import Favourite from "../../pages/Favourite";


const routes = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/games',
    element: <Games />
  },
  {
    path: '/favourite',
    element: <Favourite />
  }
])

export default routes