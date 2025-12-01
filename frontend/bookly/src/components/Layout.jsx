import { Outlet } from "react-router-dom";
import Navbar from './Navbar'
import Footer from './Footer'
import { useEffect, useState } from "react";
import { useRefreshMutation } from "../features/auth/authApiSlice";
import { useSelector } from "react-redux";
import { selectCurrentToken } from "../features/auth/authSlice";
import CircularProgress from '@mui/material/CircularProgress';

const Layout = () => {
  const [refresh] = useRefreshMutation();
  const token = useSelector(selectCurrentToken);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async () => {
      if (!token) {
        try {
          await refresh(); // waits for refresh mutation
        } catch (err) {
          console.log(err);
        }
      }
      setLoading(false); // done checking
    };
    check();
  }, [token, refresh]);

  if (loading) return ( <div style={{height: "100vh"}} className="flex-center">
      <CircularProgress size={40} />
    </div> )
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
