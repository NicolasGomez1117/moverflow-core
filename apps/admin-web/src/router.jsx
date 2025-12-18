import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Appliance from './pages/Appliance.jsx';
import Claims from './pages/Claims.jsx';
import Delivery from './pages/Delivery.jsx';
import Warehouse from './pages/Warehouse.jsx';
import ShiftPlanner from './pages/ShiftPlanner.jsx';
import AddMovers from './pages/AddMovers.jsx';
import LogoShowcase from './pages/LogoShowcase.jsx';
import Login from './pages/Login.jsx';
import NotFound from './pages/NotFound.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <ProtectedRoute><Layout /></ProtectedRoute>,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'appliances',
        element: <Appliance />,
      },
      {
        path: 'claims',
        element: <Claims />,
      },
      {
        path: 'delivery',
        element: <Delivery />,
      },
      {
        path: 'warehouse',
        element: <Warehouse />,
      },
      {
        path: 'shift-planner',
        element: <ShiftPlanner />,
      },
      {
        path: 'logo',
        element: <LogoShowcase />,
      },
      {
        path: 'add-movers',
        element: <AddMovers />,
      },
    ],
  },
]);

export default router;
