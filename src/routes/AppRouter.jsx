import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import MainLayout from '../components/layout/MainLayout'; // <-- Import Layout
import Dashboard from '../pages/dashboard/Dashboard';     // <-- Import Dashboard
import Products from '../pages/products/Products';
import Clients from '../pages/clients/Clients';
import ClientDetails from '../pages/clients/ClientDetails';
import Orders from '../pages/orders/Orders';
import OrderCreate from '../pages/orders/OrderCreate';
import OrderDetails from '../pages/orders/OrderDetails';
import ProtectedRoute from './ProtectedRoute';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Routes Protégées avec Layout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}> {/* <-- Layout kayghallef kolchi */}
          <Route path="/" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="clients" element={<Clients />} />
          <Route path="clients/:id" element={<ClientDetails />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/new" element={<OrderCreate />} />
          <Route path="orders/:id" element={<OrderDetails />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRouter;