import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/layouts/LandingPage/Header.jsx';
import AppIntro from '../components/layouts/LandingPage/AppIntro.jsx';
import AppPreview from '../components/layouts/LandingPage/AppPreview.jsx';
import Features from '../components/layouts/LandingPage/Features.jsx';

import Modal from "../components/Modal.jsx";
import Login from "../Pages/Auth/Login.jsx";
import SignUp from "../Pages/Auth/SignUp.jsx";
import { useContext } from 'react';
import { UserContext } from '../context/userContext.jsx';

const LandingPage = () => {
    const {user} = useContext(UserContext);
    const navigate = useNavigate();

    const [openAuthModal, setOpenAuthModal] = useState();
    const [currentPage, setCurrentPage] = useState("login");

    const handleCTA = () => {
        if(!user){
            setOpenAuthModal(true);
        } else {
            navigate("/dashboard");
        }
    };

    const getFooter = () => (<div id="footer" className="w-full mt-20">
            <p className="text-center select-none pb-2 shadow-amber-400 shadow-xl">Made by Anant Chavan</p>
        </div>)

    const closeAuthModal = () => setOpenAuthModal(false);

    return <><div className="bg-[#fff3ef] w-full min-h-[160vh]">
        
        <Header showAuthModal={() => {
            setOpenAuthModal(true)}} 
            user={user}
            accessPoint="frontend"/>

        <AppIntro />

        <AppPreview />

        <Features />

        {getFooter()}

    </div>
    

    <Modal
    isOpen={openAuthModal}
    onClose={() => {
        closeAuthModal(false);
        setCurrentPage("login");
    }}
    hideHeader
    >
        <div>
            {currentPage === 'login' && (
            <Login setCurrentPage={setCurrentPage} />)}

            {currentPage === 'signup' && (
            <SignUp setCurrentPage={setCurrentPage} />)}
        </div>
    </Modal>

    </>
}


export default LandingPage;