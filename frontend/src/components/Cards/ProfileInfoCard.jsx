import { useContext } from 'react';
import { UserContext } from '../../context/userContext';
import { useNavigate } from 'react-router-dom';

const ProfileInfoCard = () => {

    const { user, clearUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        navigate("/");
    };

    const addProfilePicture = () => {
        
        const userFullName = user.name.split(" ");

        // Display user profile picture or uinitials of user's name
        const userProfile = user.profileImageUrl ? 
            <img
            src={user.profileImageUrl}
            alt="user profile picture"
            className="min-w-14 max-w-14 min-h-14 max-h-14 shadow-2xl rounded-full" /> : 
            <div
            className="min-w-14 max-w-14 min-h-14 max-h-14 border-1 border-[#e1d7d7] rounded-full grid place-content-center bg-[#fa9e33] text-[#fff] select-none">
                {userFullName[0][0] + (userFullName[1]?.at(0) ?? "") }
            </div>

        return userProfile;
    }

    const addFullName = () => <p className="font-semibold">{user.name}</p>
    const addLogoutBtn = () => <button className="text-[#ff7c02d1] font-bold relative bottom-1 1 hover:cursor-pointer hover:text-[#ff7c0261]"
    onClick={handleLogout}>Logout</button>

    return (
        <div id="profile-container" className="flex gap-2">
            {addProfilePicture()}
            <div id="profile-text-container" className="flex flex-col items-start justify-center">
                {addFullName()}
                {addLogoutBtn()}
            </div>

        </div>
    )
}

export default ProfileInfoCard;
