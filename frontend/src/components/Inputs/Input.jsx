import React, {useState} from 'react'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Input = ({ value, onChange, label, placeholder, type }) => {

    const [showPassword, setShowPassword] = useState(false);

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };

  return (
    <div className="flex flex-col gap-2">
      <label className="">{label}</label>

      <div className="input-box flex border-2 border-gray-200">
        <input
            type={
                type == "password" ? (showPassword ? "text" : "password") : type
            }
            placeholder={placeholder}
            className="w-full bg-transparent p-2 pl-3 duration-200 focus:outline-1 outline-[#e19a28]"
            value={value}
            onChange={(e) => onChange(e)}
        />

        {type === "password" && (
            <div className="h-[40px] flex items-center p-2">
            {showPassword ? (
                <FaRegEye
                    size={22}
                    className="text-primary  cursor-pointer "
                    onClick={() => toggleShowPassword()}
                />
            ) : 
            (<FaRegEyeSlash
                size={22}
                className="text-slate-400 cursor-pointer "
                onClick={() => toggleShowPassword()}
                />)}
            </div>
        )}
      </div>
    </div>
  )
}

export default Input;
