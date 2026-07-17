import { useState, useEffect } from "react"
import {  useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layouts/DashboardLayout";

import { LuPlus } from "react-icons/lu";
import { CARD_BG } from "../../utils/data.js";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance.js";
import { API_PATHS } from "../../utils/apiPaths.js";
import moment from "moment";
import SummaryCard from "../../components/Cards/SummaryCard.jsx";
import Modal from "../../components/Modal.jsx";
import CreateSessionForm from "./CreateSessionForm.jsx";
import DeleteSessionConfirmation from "./DeleteSessionConfirmation.jsx";


const Dashboard = () => {

    const navigate = useNavigate();

    const [openCreateModal, setOpenCreateModal] = useState(false);
    const [sessions, setSessions] = useState([]);

    const [openDeleteAlert, setOpenDeleteAlert] = useState({
        open: false,
        data: null
    });

    const fetchAllSessions = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.SESSION.GET_ALL);
            setSessions(response.data);
        } catch (error){
            console.error("Couldn't fetch sessions. ", error.message);
        }
    };

    const addSessions = () => {
        return ( sessions &&
            sessions.map((data, index) => {
                return <SummaryCard indexNo={index}
                key={data?._id}
                color={CARD_BG[index % CARD_BG.length]}
                role={data?.role || ""}
                topicsToFocus={data?.topicsToFocus || ""}
                experience={data?.experience || "--"}
                questions={data?.questions?.length || "--"}
                description={data?.description || ""}
                lastUpdated={
                  data?.updatedAt
                    ? moment(data.updatedAt).format("Do MMM YYYY")
                    : ""
                }
                onSelect={() => navigate(`/interview-prep/${data?._id}`)}
                onDelete={() => toggleSessionDeletionModal(data)}
                />
            })
        );
    }

    const toggleSessionCreationModal = () => setOpenCreateModal(!openCreateModal);


    const toggleSessionDeletionModal = (data = null) => setOpenDeleteAlert(prev => ({open: !prev.open, data: data ? data._id : null}));


    const deleteSession = async () => {
        try{
            console.log(axiosInstance);
            const response = await axiosInstance.delete(API_PATHS.SESSION.DELETE(openDeleteAlert.data));

            if(response.data && response.data.success){ 
                setSessions(sessions.filter(data => (data._id !== openDeleteAlert.data)));
                toggleSessionDeletionModal();
            }

        } catch(error){
            console.error("Server error. Couldn't delete session: ", error.message);
        }
        
    }; 

    useEffect(() => {
        fetchAllSessions()
    }, 
    []);

    const addButton = (buttonText) => {
        return (<button 
            className="bg-[#fc8823] hover:bg-[#fc8823c5] duration-200 hover:cursor-pointer rounded-4xl text-nowrap text-[#fff] px-6 py-1"
            onClick={() => setOpenCreateModal(true)}
            >
                <div className="flex min-h-full gap-1 p-2 px-1">
                    <LuPlus className="relative top-1 text-xl"/>
                    <p className="text-lg">{buttonText}</p>
                </div>
        </button>);
    }
    
    return( <div id="sessions" className="min-h-full">
        <DashboardLayout>
        { openDeleteAlert.open && 
        <Modal 
        isOpen={openDeleteAlert.open}
        onClose={() => {
            toggleSessionDeletionModal();
        }}
        hideHeader={false}
        >
            <DeleteSessionConfirmation deleteSession={() => deleteSession()}/>
        </Modal> }
        <div className="w-full flex flex-col items-center">

            {/* Modal for creating new sessions. */}
            {
            openCreateModal && 
            (<Modal 
            isOpen={openCreateModal}
            onClose={toggleSessionCreationModal}
            hideHeader={false}
            >
                <CreateSessionForm />
            </Modal>)
            }

            { /* All the sessions to be here */ }
            <div id="session-grid" className="pt-36 grid relative w-4/5 py-10 gap-5 grid-cols-[repeat(auto-fit,minmax(23rem,1fr))]">
            { addSessions() } 
            </div>

        </div>

        {/* Button to add new Q&A sessions */}
        {!openCreateModal && <div className="fixed right-[2.8vw] bottom-1/10">  
            {addButton("Add new")}
        </div>}

        </DashboardLayout>
        </div>
        );
}


export default Dashboard;