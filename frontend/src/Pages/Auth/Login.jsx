import {useState, useContext} from "react";
import { useNavigate } from "react-router-dom";

import Input from "../../components/Inputs/Input.jsx";
import { isInputFilled, showError } from "../../utils/inputErrors.js";

import axiosInstance from "../../utils/axiosInstance.js";
import { API_PATHS } from "../../utils/apiPaths.js";
import { UserContext } from "../../context/userContext.jsx";

const Login = ({ setCurrentPage }) => {

    const [userEmail, setUserEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [errorStatus, setErrorStatus] = useState({isError: false, message: ""});


    const { updateUser } = useContext(UserContext);
    let navigate = useNavigate();

    const handleFieldChange = (e, setField) => setField(e.target.value);

    const handleSubmit = async () => {
        try {
            const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
                email: userEmail,
                password: userPassword
            });

            const { token } = response.data;

            if(token){
                localStorage.setItem("token", token);
                updateUser(response.data);
                navigate("/dashboard");
            }
        } catch (error) {
            if(error.response && error.response.data.message) {
                showError(error.response.data.message, errorStatus, setErrorStatus);
            } else {
                showError("Something went wrong. Please try again.", errorStatus, setErrorStatus);
            }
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

    return <div className="flex flex-col p-8">

        <div id="login-header">
            <h3 className="font-semibold text-2xl">Welcome Back</h3>
        </div>

        <p>Please enter your details to log in</p>

        <div id="input-form" className="pt-5 flex flex-col gap-6">

            <div id="input-fields" className="flex flex-col gap-4">

                {addInput(userEmail, "Email", e => handleFieldChange(e, setUserEmail) , "email", "johndoe@interviewprep.in")}

                {addInput(userPassword, "Password", e => handleFieldChange(e, setUserPassword), "password", "Min 8 Characters")}

            </div>

            {errorStatus.isError && <p className="text-red-700 bottom-31 pl-1 font-semibold text-[14px] absolute">{errorStatus.message}</p>}

            <button 
            className={`rounded-md font-semibold bg-[#000] ${errorStatus.isError ? 'mt-4' : "mt-0" } py-2 text-md text-[#fff] hover:cursor-pointer hover:bg-[#2d2d2d] duration-200`}
            onClick={() => !isInputFilled([userEmail, userPassword]) ? 
                showError("One or more inputs empty", errorStatus, setErrorStatus) : 
                handleSubmit()} 
            >LOGIN</button>

                
        </div>

        <p className="pt-4 pl-2 select-none">Don't have an account? <span className="text-[#ff6600] hover:text-[#884315c6] hover:cursor-pointer select-none duration-100" onClick={() => {
            setCurrentPage("signup");
        }}>SignUp</span></p>

    </div>

}

export default Login;