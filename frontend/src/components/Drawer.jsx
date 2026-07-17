import {LuX} from "react-icons/lu"

const Drawer = ({ isOpen, onClose, title, children}) => {

  return (
    <div id="drawer"
    className={`fixed ${isOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-500 right-0 top-[80px] h-full max-w-140 min-w-140 bg-[#fefefe] border-l-2 shadow-2xl border-[#d9d5d536]`}>
        <div className="h-full relative flex flex-col">
            <button
            type="button"
            className="text-[#c4b9b9] hover:cursor-pointer hover:text-[#978f8f] absolute p-6 pr-0 top-0 right-0 z-10"
            onClick={onClose}
            >
            <LuX size={24} className="mt-2 m-6"/>
            </button>
            <div id="explanation-content"
            className="overflow-y-scroll flex-1 min-h-0 pt-8"> {/* Add padding-top to make room for button */}
                <h2
                className="ml-8 mt-2 font-semibold text-xl">{title}</h2>
                <div id="explanation"
                className="mt-2 ml-2 p-9 pt-2 pb-25">
                    {children}
                </div>
            </div>
        </div>
    </div>
  )
};

export default Drawer;
