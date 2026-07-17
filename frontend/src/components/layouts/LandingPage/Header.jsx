import { Link } from "react-router-dom";
import ProfileInfoCard from "../../Cards/ProfileInfoCard";


const Header = ({ showAuthModal, user, accessPoint }) => {

    const addLogo = () => {
        return (
        <div id="logo">
            <h1 className="text-2xl text-nowrap font-bold">Interview Prep AI</h1>
        </div>);
    };

    const addUserProfile = () => {

        const addButton = (buttonText) => {
            return (
                <button 
            className="bg-[#fc8823] hover:bg-[#fc8823c5] duration-200 hover:cursor-pointer rounded-4xl text-nowrap text-[#ffffff] px-6 py-2"
            onClick={showAuthModal}
            >
                {buttonText}
            </button>
            );
        }

        return user ? <ProfileInfoCard /> : addButton("Login / SignUp")
    };

    
    return (
        <div id="header-container" 
        className={`w-full flex justify-around xs:gap-[30vw] gap-[20vw] md:gap-[41.6vw] pt-8 mx-5 md:mx-0
        border-b-1 border-[#f2ecec] shadow-xs z-51 ${accessPoint === "dashboard" ? "fixed top-0 left-0" : "static"}`}
        style={
            showAuthModal ? { 
                border: "none", 
                boxShadow: "none"
            } : {
            backgroundColor: accessPoint === "dashboard" ? "#fefefe" : "transparent",}}>

            <Link to={showAuthModal ? "/" : "/dashboard"}>
                {addLogo()}
            </Link>

            <div id="profile-container" className="relative bottom-3">
            {addUserProfile()}
            </div>
            
            
        </div>
    );
}

export default Header;