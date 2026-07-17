import {useState, useContext} from "react";
import {useNavigate} from "react-router-dom";
import Input from "../../components/Inputs/Input.jsx";
import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector.jsx";
import { UserContext } from "../../context/userContext.jsx"; 
import { isInputFilled, showError } from "../../utils/inputErrors.js";
import { API_PATHS } from "../../utils/apiPaths.js";
import uploadImage from "../../utils/uploadImage.js";
import axiosInstance from "../../utils/axiosInstance.js";

const Signup = ({ setCurrentPage }) => {

    const [fullName, setFullName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [errorStatus, setErrorStatus] = useState({isError: false, message: ""});

    const { updateUser } = useContext(UserContext); 
    let navigate = useNavigate();

    const addInput = (value, label, onChange, type, placeholder ) => {
        return <Input 
            value={value}
            label={label}
            onChange={onChange}
            type={type}
            placeholder={placeholder}
            />
    }

    const handleFieldChange = (e, setField) => setField(e.target.value);

    const handleSubmit = async () => {
        try {

            let imgUploadRes;

            if(image) {
                imgUploadRes = await uploadImage(image);
            }
            console.log("VBefore");

            let profileImageUrl = imgUploadRes?.imageUrl || "";

            
            const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
                name: fullName,
                email: userEmail,
                password: userPassword,
                profileImageUrl
            });
            console.log("loggable");
            const { token } = response.data;

            if(token) {
                localStorage.setItem("token", token);
                updateUser(response.data);
                navigate("/dashboard");
            }
        } catch (error) {
            if(error.response && error.response.data.message) {
                showError(error.response.data.message, errorStatus, setErrorStatus);
            } else {
                console.error("SignUp failed. Error: ", error.message || "");
                showError("Something went wrong. Please try again.", errorStatus, setErrorStatus);
            }
        }
    }

    return <div className="flex flex-col p-8">
        <div id="login-header">
            <h3 className="font-semibold text-2xl">Create an account</h3>
        </div>

        <p>Join us today by entering your details below.</p>

        <div id="profile-picture-section">
            <ProfilePhotoSelector 
            setImage={setImage}
            setPreview={setPreview}
            image={image}
            preview={preview}/>
        </div>

        <div id="input-form" className="pt-5 flex flex-col gap-6">
            <div id="input-fields"
            className="flex flex-col gap-4">

                {addInput(fullName, "Full Name", (e) => handleFieldChange(e, setFullName), "text", "John Doe")}

                {addInput(userEmail, "Email", (e) => handleFieldChange(e, setUserEmail), "email", "johndoe@interviewprep.in")}

                {addInput(userPassword, "Password", (e) => handleFieldChange(e, setUserPassword), "password", "Min 8 Characters")}

            </div>

            {errorStatus.isError && 
            <p 
            className="text-red-700 bottom-31 pl-1 font-semibold text-[14px] absolute"
            >{errorStatus.message}</p>}   

            <button 
            className={`rounded-md font-semibold bg-[#000] py-2 ${errorStatus.isError ? 'mt-4' : 'mt-0'} text-md text-[#fff] hover:cursor-pointer hover:bg-[#2d2d2d] duration-200`}

            onClick={() => {
                !isInputFilled([fullName, userEmail, userPassword]) ? 
                showError("One or more inputs empty", errorStatus, setErrorStatus) :
                handleSubmit();
            }}>SIGNUP</button>

            
        </div>
        <p className="pt-4 pl-2 select-none">Already an account? <span className="text-[#ff6600] hover:text-[#884315c6] select-none hover:cursor-pointer duration-100" onClick={() => {
            setCurrentPage("login");
        }}>Login</span></p>
    </div>
}


export default Signup;