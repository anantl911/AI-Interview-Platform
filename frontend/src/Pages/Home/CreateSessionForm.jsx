import {useState} from "react"
import axiosInstance from "../../utils/axiosInstance.js";
import Input from "../../components/Inputs/Input.jsx";
import { isInputFilled, showError } from "../../utils/inputErrors.js";
import { API_PATHS } from "../../utils/apiPaths.js";
import { useNavigate } from "react-router-dom";
import Spinner from "../../components/Spinner/Spinner.jsx";

const CreateSessionForm = () => {

    const [role, setRole] = useState("");
    const [focusTopics, setFocusTopics] = useState("");
    const [experienceYears, setExperienceYears] = useState("");
    const [sessionDescription, setSessionDescription] = useState("");
    const [errorStatus, setErrorStatus] = useState({isError: false, message: ""});

    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleFieldChange = (e, valueSetter) => valueSetter(e.target.value);

    const handleSubmit = async () => {
        try {

            const formData = { role, 
                topicsToFocus: focusTopics,
                experience: experienceYears,
                description: sessionDescription 
            }
            setIsLoading(true);
            const aiResponse = await axiosInstance.post(
                API_PATHS.AI.GENERATE_QUESTIONS,
                {
                    role: role,
                    experience: experienceYears,
                    topicsToFocus: focusTopics,
                    numberOfQuestions: 4
                }
            )

            const generatedQuestions = aiResponse.data;

            const response = await axiosInstance.post(API_PATHS.SESSION.CREATE, {
                ...formData, 
                questions: generatedQuestions
            });

            if (response.data?.session?._id) {
                navigate(`/interview-prep/${response.data?.session?._id}`);
            }
            
        } catch(error){
            if(error.response && error.response.data.message){
                showError(error.response.data.message, errorStatus, setErrorStatus)
            } else {
                showError("Something went wrong. Please try again.", errorStatus, setErrorStatus)
            }
        } finally {
            setIsLoading(false);
        }
    };

    const addInput = (value, label, onChange, type, placeholder ) => {
        return <Input 
            value={value}
            label={label}
            onChange={onChange}
            type={type}
            placeholder={placeholder}
            />
    };

    return (
          <div className="flex flex-col p-12">
        
              <div id="login-header">
                  <h3 className="font-semibold text-2xl">Start a New Interview Journey!</h3>
              </div>
    
              <p>Fill out a few details and unlock your personalized set of interview questions!</p>
    
              <div id="input-form" className="pt-5 flex flex-col gap-6">
    
                  <div id="input-fields" className="flex flex-col gap-6">
    
                        {addInput(role, "Target Role", e => handleFieldChange(e, setRole) , "text", "(e.g. Frontend Developer, UI/UX Designer, etc)")} 
                        
                        {addInput(experienceYears, "Years of Experience", e => handleFieldChange(e, setExperienceYears), "text", "(e.g. 1 year, 3 years, 5+ years)")} 
                        
                        {addInput(focusTopics, "Topics to Focus On", e => handleFieldChange(e, setFocusTopics), "text", "(Comma-separated. e.g. React, Node.js, MongoDB)")} 
                        
                        {addInput(sessionDescription, "Description", e => handleFieldChange(e, setSessionDescription), "text", "(Any specific goals or notes for this session")}

                  </div>
    
                  {errorStatus.isError && <p className="text-red-700 bottom-25 pl-1 font-semibold text-[14px] absolute">{errorStatus.message}</p>}
    
                  <button 
                  type="submit"
                  className={`rounded-md font-semibold bg-[#000] ${errorStatus.isError ? 'mt-4' : "mt-0" } py-2 text-[#fff] hover:cursor-pointer hover:bg-[#2d2d2d] duration-200`}
                  onClick={() => !isInputFilled([role, focusTopics, experienceYears, sessionDescription]) ? 
                      showError("One or more inputs empty", errorStatus, setErrorStatus) : 
                      handleSubmit()} 
                  ><Spinner 
                    postSpinnerText="Create Session"
                    isLoading={isLoading}/>
                </button>
    

              </div>
    
          </div>
    )
}

export default CreateSessionForm;
