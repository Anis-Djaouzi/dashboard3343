import "./sidebar.scss"
import DashboardIcon from '@mui/icons-material/Dashboard';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import AssessmentIcon from '@mui/icons-material/Assessment';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SettingsSystemDaydreamIcon from '@mui/icons-material/SettingsSystemDaydream';
import PsychologyOutlinedIcon from '@mui/icons-material/PsychologyOutlined';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import ExitToAppOutlinedIcon from '@mui/icons-material/ExitToAppOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import { Link } from "react-router-dom";
import { useContext } from "react";
import { DarkModeContext } from "../context/darkModeContext";

const SideBar = () => {
    const {dispatch} = useContext(DarkModeContext)
  return (
    <div className='sidebar'>
        <div className="top">
            <Link to ="/">
                <span className="logo">DashBoard</span>
            </Link>
        </div>
        <hr />
        <div className="center">
            <ul>
                <p className="title">MAIN</p>
                <Link to ="/"  style={{textDecoration:"none"}}>
                    <li >
                        <DashboardIcon className="icon"/>
                        <span>DashBoard</span>
                    </li>
                </Link>
                <p className="title">Lists</p>
                <Link to="/users" style={{textDecoration:"none"}}>
                    <li>
                        <Person2OutlinedIcon className="icon" />
                        <span>Users</span>
                    </li>
                </Link>
                <Link  to="/products" style={{textDecoration:"none"}} >
                    <li>
                        <LocalGroceryStoreIcon className="icon" />
                        <span>Products</span>
                    </li>
                </Link>
                <Link to="/orders" style={{textDecoration:"none"}}>
                    <li>
                        <CreditCardIcon className="icon" />
                        <span>Orders</span>
                    </li>
                </Link>
                <Link to="/delivery" style={{textDecoration:"none"}}>
                    <li>
                        <AssessmentIcon className="icon"/>
                        <span>Delivery</span>
                    </li>
                </Link>
                <p className="title">USEFUL</p>
                <Link  to="/stats" style={{textDecoration:"none"}} >
                    <li>
                        <AssessmentOutlinedIcon className="icon" />
                        <span>stats</span>
                    </li>
                </Link>
                <Link  to="/notifications" style={{textDecoration:"none"}} >
                    <li>
                        <NotificationsNoneIcon className="icon" />
                        <span>Notifications</span>
                    </li>
                </Link>
                
                <p className="title">SERVICE</p>
                <li>
                    <SettingsSystemDaydreamIcon className="icon" />
                    <span>Sysem Health</span>
                </li>
                <li>
                    <PsychologyOutlinedIcon className="icon" />
                    <span>Logs</span>
                </li>
                <li>
                    <SettingsApplicationsIcon className="icon"/>
                    <span>Setting</span>
                </li>
                <p className="title">USER</p>
                <Link to="/profile" style={{textDecoration:"none"}}>
                    <li>
                        <AccountCircleOutlinedIcon className="icon" />
                        <span>Profile</span>
                    </li>
                </Link>
                
                <Link to="/login" style={{textDecoration:"none"}}>
                    <li>
                        <ExitToAppOutlinedIcon className="icon" />
                        <span>Logout</span>
                    </li>
                </Link>
                
            </ul>
        </div>
        <div className="bottom">
            <div className="colorOption" onClick={()=> dispatch({type : "LIGHT"})}></div>
            <div className="colorOption" onClick={()=> dispatch({type : "DARK"})}></div>
        </div>
    </div>
  )
}

export default SideBar ;
