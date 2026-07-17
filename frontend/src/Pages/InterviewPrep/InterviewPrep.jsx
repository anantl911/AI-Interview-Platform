import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layouts/DashboardLayout.jsx";
import moment from "moment";
import {AnimatePresence, motion} from "framer-motion";
import { LuCircleAlert, LuListCollapse } from "react-icons/lu";
import { toast } from "react-hot-toast";
import RoleInfoHeader from "../../components/RoleInfoHeader.jsx";
import axiosInstance from "../../utils/axiosInstance.js";
import { API_PATHS } from "../../utils/apiPaths.js";
import QuestionCard from "../../components/Cards/QuestionCard.jsx";
import SkeletonLoader from "../../components/Spinner/SkeletonLoader.jsx";
import Drawer from "../../components/Drawer.jsx";
import AIResponsePreview from "./Components/AIResponsePreview.jsx";

const InterviewPrep = () => {

    const { sessionId } = useParams();

    const [sessionData, setSessionData] = useState(null);
    const [sortedSessionData, setSortedSessionData] = useState(null);

    const [errorMsg, setErrorMsg] = useState("");

    const [openLeanMoreDrawer, setOpenLeanMoreDrawer] = useState(false);
    const [explanation, setExplanation] = useState(null);

    const [isLoading, setIsLoading] = useState(false);
    const [isUpdateLoader, setIsUpdateLoader] = useState(false);

    const fetchSessionDetailsById = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.SESSION.GET_ONE(sessionId));

            if(response.data && response.data.success) {
                setSessionData(response.data.session);
            }

        } catch (error) {
            console.error("Server error. Couldn't access session.")
        }
    };

    const generateConceptExplanation = async (question) => {
        try{
            setErrorMsg("");
            setExplanation(null);

            setIsLoading(true);
            setOpenLeanMoreDrawer(true);

            const response = await axiosInstance.post(API_PATHS.AI.GENERATE_EXPLANATION,
                {
                    question
                }
            );

            if(response.data) {
                setExplanation(response.data);
            }

        } catch (error) {
            setExplanation(null);
            setErrorMsg("Failed to generate explanation. Try again later.");
        } finally {
            setIsLoading(false);
        }
    };


    const toggleQuestionPinStatus = async (questionId) => {
        try {

            setSessionData(prevSessionData => {
                if (!prevSessionData) return prevSessionData;
                
                const updatedQuestions = prevSessionData.questions.map(question => 
                    question._id === questionId 
                        ? { ...question, isPinned: !question.isPinned }
                        : question
                );
                
                return {
                    ...prevSessionData,
                    questions: updatedQuestions
                };
            });


            const response = await axiosInstance.post(
                API_PATHS.QUESTION.PIN(questionId)
            );

            if(response.data && response.data.questions){
                toast.success("Question updated!");
            }
        } catch (error) {
            console.error("Error: ", error);
            fetchSessionDetailsById();
            toast.error("Failed to pin question");
        }
    };


    const uploadMoreQuestions = async () => {}; // To be added later!

    useEffect(() => console.log("Explanation", explanation), [explanation]);

    useEffect(() => {
        if(sessionId) {
            fetchSessionDetailsById();
        }

        return () => {};
    }, []);

    useEffect(() => {
        if(sessionData) {
            const sortedQuestions = sessionData.questions.slice().sort((a, b) => {
                if(a.isPinned && !b.isPinned) return -1;
                if(!a.isPinned && b.isPinned) return 1;
                return 0;
            });
            setSortedSessionData(sortedQuestions);
        }
    }, [sessionData]);


    return <div>
        <DashboardLayout>
            {sessionData && <RoleInfoHeader 
                role={sessionData?.role || ""}
                topicsToFocus={sessionData?.topicsToFocus || ""}
                experience={sessionData?.experience || "--"}
                questions={sessionData?.questions?.length || "--"}
                description={sessionData?.description || "--"}
                lastUpdated={
                    sessionData?.updatedAt
                    ? moment(sessionData.updatedAt).format("Do MMM YYYY")
                    : ""
                }
            />}

            <div id="question-answers" className="bg-[#f9f7f7] z-50 min-h-[65vh] mr-[9vw] xs:mr-0 ml-[9.8vw]">
                <h2 className="font-semibold text-2xl pt-5">Interview Q & As</h2>
                    <div id="Q&As-container"
                    className={`col-span-12 pt-5 transition-all duration-200 ${
                        openLeanMoreDrawer ? 
                        "md:col-span-7 max-w-200" : 
                        "md:col-span-8 max-w-240"
                        }`}
                    >
                    <AnimatePresence>
                        {sortedSessionData?.map((data, index) => {
                            return (
                                <motion.div
                                key={data._id || index}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{
                                    duration: 0.4,
                                    type: "spring",
                                    stiffness: 100,
                                    delay: index*0.1,
                                    damping: 15
                                }}
                                layout 
                                layoutId={`question-${data._id || index}`}
                                style={{
                                    transformOrigin: "center top"
                                }}>
                                    <>
                                        <QuestionCard 
                                        question={data?.question}
                                        index={index}
                                        answer={data?.answer}
                                        onLeanMore={() => 
                                        generateConceptExplanation(data.question)
                                        }
                                        isPinned={data?.isPinned}
                                        onTogglePin={() => toggleQuestionPinStatus(data._id)}/>
                                    </>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>

            <div>
                <Drawer 
                    isOpen={openLeanMoreDrawer}
                    onClose={() => setOpenLeanMoreDrawer(false)}
                    title={!isLoading && explanation?.data?.title}
                >
                    {errorMsg ? 
                        <p className="flex gap-2 text-sm text-amber-600 font-medium">
                            <LuCircleAlert className="mt-1" /> {errorMsg}
                        </p> :
                        isLoading ? <SkeletonLoader /> : 
                         <AIResponsePreview content={explanation?.data?.explanation} />
                    }

                </Drawer>
            </div>
        </ DashboardLayout>
        
    </div>
}

export default InterviewPrep;