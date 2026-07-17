import { HERO_PIC } from "../../../utils/data.js";

const AppPreview = () => {
    return (<div id="app-preview" className="w-full flex justify-center mt-30">
            <img src={HERO_PIC} className="max-w-[80vw] md:max-w-[60vw] border-1 hover:scale-101 duration-400 border-[#e170006c] shadow-2xl rounded-xl" />
        </div>);
}

export default AppPreview;