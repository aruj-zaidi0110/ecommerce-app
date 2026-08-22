import { Outlet, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { logout } from "../features/auth/authSlice";
import RequireRole from "../components/RequireRole";

function MainLayout() {
  const items = useSelector((state: RootState) => state.cart.items);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, userName, role } = useSelector(
    (state: RootState) => state.auth
  );

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/products">Products</Link>
        {" | "}
        <Link to="/cart">Cart ({cartCount})</Link>
        {isAuthenticated && (
          <>
            {" | "}
            <Link to="/orders">My Orders</Link>
            <RequireRole roles={["Admin"]}>
              <>
                {" | "}
                <Link to="/products/add">Add Product</Link>
                {" | "}
                <Link to="/admin/orders">Admin Orders</Link>
              </>
            </RequireRole>
          </>
        )}
        {" | "}
        {isAuthenticated ? (
          <>
            <span>Welcome, {userName}</span>
            {role && <span> ({role})</span>}
            {" | "}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}

export default MainLayout;