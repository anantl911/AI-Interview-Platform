import { useNavigate } from "react-router-dom";

const AppIntro = () => {

    const navigate = useNavigate();

    return (
        <div id="intro-page" className="w-full flex justify-center mt-25">
            <div id="intro-container" className="flex justify-around sm:gap-[2vw] flex-col mx-5 sm:pl-[3.75vw] lg:pl-0 md:mx-0 md:flex-row lg:gap-[8.5vw] xl:gap-[14.5vw]">
                <div id="intro-text" className="flex flex-col gap-4">
                    <p className="font-semibold border-[rgb(208,161,5)] text-[#d2570a] border-2 w-fit p-1 px-4 text-sm rounded-2xl bg-[#fcefbc8d]">✨  AI Powered</p>
                    <p className="text-5xl font-[400] md:max-w-[30vw]">Ace Interviews with <span className="bg-gradient-to-r from-[#fac34f] to-[#f9871e] bg-clip-text text-transparent font-medium">AI-Powered</span> Learning</p>
                </div>

                <div id="get-started-section" className="flex flex-col gap-5 relative top-8 lg:right-10"> 
                    <p className="max-w-130 font-medium">Get role-specific questions, expand answers when you need them, dive deeper into concepts, and organize everything your way. From preparation to mastery -- your ultimate inteview toolkit is here.</p> {/* USELESS GET RID OF THIS COMMENT! Get role-specific questions, expand answers when you need them, dive deeper into concepts, and organize everything your way. From preparation to mastery -- your ultimate inteview toolkit is here. */}
                    <button className="bg-[#000000] hover:bg-[#312f2f] duration-200 hover:cursor-pointer rounded-4xl text-nowrap text-md text-[#ffffff] px-6 py-2 w-fit"
                    onClick={() => {
                        navigate("/dashboard");
                    }}>Get Started</button>
                </div>
            </div>
        </div>
    );
}

export default AppIntro;

        