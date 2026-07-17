import {useState, useRef} from 'react';
import { LuUser, LuUpload, LuTrash } from "react-icons/lu";

const ProfilePhotoSelector = ( { image, setImage, preview, setPreview } ) => {

    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if(file){
            setImage(file);

            const preview = URL.createObjectURL(file);
            if(setPreview){
                setPreview(preview);
            }
            setPreviewUrl(preview);
        }

    };

    const handleRemoveImage = () => {
        setImage(null);
        setPreviewUrl(null);

        if(setPreview){
            setPreview(null);
        }
    };

    const onChooseFile = () => {
        inputRef.current.click();
    };

    return (
        <div className="w-full flex justify-center mt-8 mb-2">
            <input 
            type="file" 
            accept="image/*"
            ref={inputRef}
            onChange={handleImageChange}
            className="hidden" />
            
            {!image ? (
                <div className="relative">
                    <LuUser className="rounded-full w-20 h-auto bg-[#fdf5e9] text-[#e26822]  p-6" />

                    <button type="button" className="absolute right-[2px] bottom-[-5px] bg-[#f94c00] text-[#fff] hover:cursor-pointer text-xl rounded-full size-8 grid place-content-center" onClick={onChooseFile}>
                        <LuUpload/>
                    </button>
                </div> ):
                (<div className="relative">
                    <div className="max-w-20 max-h-20 min-h-20 min-w-20 rounded-full overflow-hidden flex justify-center items-center">
                        <img 
                        src={preview || previewUrl}
                        className="object-cover"
                        alt="profile picture"
                        />
                    </div>

                    <LuTrash
                    onClick={handleRemoveImage}
                    className="absolute right-0 bottom-[-10px] bg-[#f94c00] text-[#fff] hover:cursor-pointer  rounded-full size-8 p-2 grid place-content-center"/>
                </div>)
            }
        </div>
        )
    }

export default ProfilePhotoSelector;
