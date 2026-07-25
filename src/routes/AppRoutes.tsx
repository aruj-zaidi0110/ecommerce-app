import { BrowserRouter, Routes, Route} from "react-router-dom"
import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";
import CartPage from "../pages/CartPage";
import NotFoundPage from "../pages/NotFoundPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import AddProductPage from "../pages/AddProductPage";
import EditProductPage from "../pages/EditProductPage";
import LoginPage from "../pages/LoginPage";
import ProtectedRoute from "../components/ProtectedRoute";
import RegisterPage from "../pages/RegisterPage";
import PublicOnlyRoute from "./PublicOnlyRoute";
import OrdersPage from "../pages/OrdersPage";
import AdminOrdersPage from "../pages/AdminOrdersPage";

function AppRoutes(){
    return(
      <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/products" element={<ProtectedRoute><ProductsPage/></ProtectedRoute>}/>
        <Route path="/cart" element={<CartPage/>}/>
        <Route path="/products/:id" element={<ProtectedRoute><ProductDetailsPage/></ProtectedRoute>}/>
        <Route path="/products/add" element={<ProtectedRoute><AddProductPage/></ProtectedRoute>}/>
        <Route path="/products/edit/:id" element={<ProtectedRoute><EditProductPage /></ProtectedRoute>}/>
        <Route path="/login" element={
          <PublicOnlyRoute>
          <LoginPage/>
          </PublicOnlyRoute>
          }/>
        <Route path="/register" element={
          <PublicOnlyRoute>
          <RegisterPage/>
          </PublicOnlyRoute>
          }/>
        </Route>
        <Route path="/orders" element={<OrdersPage/>}/>
        <Route path="/admin/orders" element={<AdminOrdersPage/>}/>
        <Route path="*" element={<NotFoundPage/>}/>
      </Routes>
      
      </BrowserRouter>
    );
}

export default AppRoutes;