import { useState, useRef, useEffect } from 'react'
import { LuChevronDown, LuPin, LuPinOff, LuSparkles, LuSearch } from 'react-icons/lu';
import AIResponsePreview from '../../Pages/InterviewPrep/Components/AIResponsePreview';

const QuestionCard = ({
    question,
    answer,
    index,
    onLeanMore,
    isPinned,
    onTogglePin
}) => {
  
    const [isExpanded, setIsExpanded] = useState(false);
    const [height, setHeight] = useState(0);
    const contentRef = useRef(null);

    useEffect(() => {
        if (isExpanded){
            const contentHeight = contentRef.current.scrollHeight;
            setHeight(contentHeight + 10);
        } else {
            setHeight(0);
        }
    }, [isExpanded]);

    const toggleExpansion = () => setIsExpanded(!isExpanded);

    return (
      <div
      id={`session-Q&A-${index+1}`}
      className={`question my-5 border-1 w-full group hover:cursor-pointer rounded-md shadow-xs bg-[#fbfbfb] border-[#e3e2e29b]`}
      onClick={toggleExpansion}>
        <div className="question-container relative w-full px-4 py-4 flex select-none"
        ref={contentRef}>
                <div className="flex gap-2">
                    <div className="flex items-center bg-[#edecec76] px-2"><LuSearch className="text-xs"/></div>
                    <div className="question-text xs:text-nowrap">
                        <p>{question}</p>
                </div>

                <div className="absolute w-full left-0">
                    <div className="w-full flex gap-2 justify-end">
                        <div className="bg-[#ecedfc] text-[#646197] hidden group-hover:flex rounded-sm px-4 py-1 duration-200 hover:bg-[#d9dbf8] hover:text-[#9693b3]"
                        onClick={(e) => {
                            e.stopPropagation();
                            onTogglePin();
                        }}>{isPinned ? <LuPinOff/> : <LuPin/> }</div>
                        <div className="bg-[#e8fbfc] text-[#9693b3] hover:bg-[#b4d6d7] hover:text-[#b3b1c5] duration-200 hidden group-hover:flex rounded-sm px-4 py-1"
                        onClick={onLeanMore}><LuSparkles/></div>
                        <div className={`text-[#34666e] rounded-sm px-4 py-1 text-xl transition-transform duration-500 ${isExpanded ? 'rotate-180' : "rotate-0"}`}><LuChevronDown/></div>
                    </div>
                </div>
            </div>
        </div>

        <div className={`answer-container bg-[#fbfbfb] w-full px-6 ${isExpanded ? "py-4" : "group-hover:p-1"} duration-500  rounded-sm overflow-hidden`}>
            <div 
            className={`bg-[#ecedfc] ${isExpanded ? "p-6 py-4 duration-1000" : "p-0 px-6 duration-500"} rounded-md overflow-hidden`}
            style={{ maxHeight: isExpanded ? `${height}vh` : '0vh' }}>
                <AIResponsePreview
                content={answer} />
            </div>
        </div>
      </div>
    )
}

export default QuestionCard;
