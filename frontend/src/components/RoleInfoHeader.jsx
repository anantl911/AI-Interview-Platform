import "../components/RoleInfoHeader.css";
/**
 * RoleInfoHeader component displays current session information.
 * 
 * @param {string} role - Session role.     i.e ( Frontend Developer )
 * @param {string} topicsToFocus - Technologies or topics to focus.     i.e (MongoDB, Flask,FastAPI)
 * @param {number} experience - Years of experience.
 * @param {number} questions - Number of questions and answers.
 * @param {string} description - Description of current session.
 * @param {string} lastUpdated - Last update timestamp.
 */
const RoleInfoHeader = ({
    role,
    topicsToFocus,
    experience,
    questions,
    description,
    lastUpdated
}) => {

  /*
  _______________________________________
  Function nesting hierarchy:
    
    addSessionInfo
    |_addBlurryBlobAnimation     @desc: Adds blurry blob gradient animation   
    |_addPrimaryInfo             @desc: Primary info: Role and technologies to focus
    |  |__addRole                @desc: Add role, i.e (Frontend Developer)           
    |  |__addFocusTopics         @desc: Adds topics / technologies of focus
    |  
    |
    |_addSecondaryInfo           @desc: Secondary info: Experience Years, Question Count, and Last Update date
       |__addInfoTag             @desc: This adds info tags like (Experience 1 Years), (12 Q&As), (Lasted Updated: 11 May 2025)
  _______________________________________
  */

  const addSessionInfo = () => {

    const addBlurryBlobAnimation = () => {

      const BLOB_COLORS = ["bg-lime-400", "bg-teal-400", "bg-cyan-300", "bg-purple-400"]; // Blob colors to loop through.

      return <div className="absolute z-10 w-full blur-[65px] flex justify-end">
        <div className="w-[90%] h-full relative top-[20px]">
          <div className="absolute left-20 opacity-35">
          {
            BLOB_COLORS.map((color, index) => ( // DRY Principle!
              <div 
              key={`blob-${index+1}`}
              id={`blob-${index+1}`}
              className={`${color} min-w-350 min-h-14 rounded-full animate-blob${index+1}`}
              /> 
            ))
          }
          </div>
        </div>
      </div>
    }
  
    // === Display Primay Info. i.e (Frontend Developer / AI Engineer), Technologies/Tools to focus (i.e MongoDB, ExpressJs) ===
    const addPrimaryInfo = () => {
      
      const addRole = () => (<h2 className="text-2xl font-semibold">{role}</h2>); // Add session role. i.e (Frontend Dev / Backend Dev)

      const addFocusTopics = () => (<p className="font-medium text-[#5b5959]">{topicsToFocus}</p>); // Add focus topics i.e (MVC Architecture, MongoDB)
      

      // === Point of return for primary info ===
      return (
      <div id="primary-info">
          <div id="role-header" className="flex gap-1 flex-col">
              {addRole()}
              {addFocusTopics()}
          </div>
      </div>)};

    // === Display Secondary Info. i.e (MongoDB, ReactJS, NextJS) ===
    const addSecondaryInfo = () => {

      /*
        CONST: SECONDARY_INFO_TAGS - Array<Strings> 
        @desc: Info tags to loop through later. For DRY Principle! */
      const SECONDARY_INFO_TAGS = [
        `Experience ${experience} Years`,
        `${questions} Q&As`,
        `Last Updated: ${lastUpdated}`]; //     
      
      // === Add info tags like (Experience 2 Years), (2 Q&As), (Last Updated: 2 May 2025)
      const addInfoTag = (infoTagText, key) => (<p key={key} className="bg-[#000] text-[#fff] rounded-full p-1 px-3 text-xs font-semibold">{infoTagText}</p>); 

      // === Secondary info returned here ===
      return (
        <div 
        id="session-secondary-info"
        className="flex gap-2 pt-4">
            {SECONDARY_INFO_TAGS.map((infoTag, index) => (addInfoTag(infoTag,`infotag-${index+1}`)))}
        </div>
      );
    };

    // === Point of return for session info ===
    return (
        <div id="session-info-container"
        className="pl-[10vw] py-40 pb-20 flex flex-col gap-2" >
          <div className="min-h-[100vh] overflow-hidden w-full z-0 absolute top-[5.5rem] left-0">
            {addBlurryBlobAnimation()}
          </div>
          <div className="z-50">
            {addPrimaryInfo()}
            {addSecondaryInfo()}
          </div>
        </div>
    )
  };

  // === Point of return for RoleInfoHeader. ===
  return <div className="w-full select-none">
    {addSessionInfo()}
  </div>
}

export default RoleInfoHeader;
