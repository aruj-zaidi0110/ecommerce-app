import {Outlet, Link, useNavigate} from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { logout } from '../features/auth/authSlice';


function MainLayout(){
    const items = useSelector(
  (state: RootState) => state.cart.items
);

const cartCount = items.reduce(
  (total, item) => total + item.quantity,
  0
);

const dispatch = useDispatch();
const navigate = useNavigate();
const {isAuthenticated, userName, role} = useSelector((state:RootState)=> state.auth);

const handleLogout = ()=>{
dispatch(logout());
navigate("/login");
}

    return (
        <div>
            <nav>
                <Link to="/">Home</Link> | {" "}
                <Link to="/products">Products</Link> | {" "}
                {role === "Admin" && (
                    <Link to="/products/add">Add Product</Link>
                )
                }
                | {" "}
                <Link to="/cart">Cart</Link>
                | {" "}
                <Link to="/orders">My Orders</Link>
                 
                 {" "} | {" "}
                 <span>Cart({cartCount})</span>
                  | {" "}
                  {
                    !isAuthenticated?( <Link to="/login"> Login </Link>):(
                        <>
                        <span>Welcome, {userName}</span> {" "}
                        {
                      role && (
                              <span>
                              ({role})
                              </span>
                               )
                       }
                        {" | "}

                       {role === "Admin" && (
                            <Link to="/admin/orders">
                               Admin Orders
                             </Link>
                       )}
                      
                        {" | "}
                        <button onClick={handleLogout}>
                            Logout
                        </button>
                          </>
                    )
                 }
            </nav>
            <hr/>
            <Outlet/>
        </div>
    );
}

export default MainLayout;