import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import Header from "./LandingPage/Header";


const DashboardLayout = ( { children }) => {
    const {user} = useContext(UserContext);
  return (
    <div className="">

        <div id="page-container">
            <Header 
            showAuthModal={null} 
            user={user}
            accessPoint="dashboard"/> {/* Authentication modal not used. Temp solution! */}
            
            <div className="min-h-[100vh] bg-[#f1ebeb6b]">
            { children }
            </div>
        </div>
    </div>
  );
};

export default DashboardLayout;
