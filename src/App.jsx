import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignInPage from "./pages/auth/SignInPage";
import SignUpPage from "./pages/auth/SignUpPage";
import VerifyOtpPage from "./pages/auth/VerifyOtpPage";
import DashboardPage from "./pages/admin/dashboard/DashboardPage";
import UsersListPage from "./pages/admin/users/UsersListPage";
import UserAddPage from "./pages/admin/users/UserAddPage";
import ProductsListPage from "./pages/admin/products/ProductsListPage";
import AuthLayout from "./layouts/auth/AuthLayout";
import AdminLayout from "./layouts/admin/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/verify-otp" element={<VerifyOtpPage />} />
        </Route>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/users" element={<UsersListPage />} />
          <Route path="/user/add" element={<UserAddPage />} />
          <Route path="/products" element={<ProductsListPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
