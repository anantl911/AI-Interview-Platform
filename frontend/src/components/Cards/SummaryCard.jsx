import { LuTrash } from "react-icons/lu";

/**
 * SummaryCard component displays summary information.
 * 
 * @param {string} key - Unique key for the card.
 * @param {string} color.bgcolor - Background color.
 * @param {string} role - Role name.
 * @param {string} topicsToFocus - Technologies or topics to focus.
 * @param {number} experience - Years of experience.
 * @param {number} questions - Number of questions and answers.
 * @param {string} description - Description text.
 * @param {string} lastUpdated - Last update timestamp.
 * @param {function} onSelect - Callback for selecting the card.
 * @param {function} onDelete - Callback for deleting the card.
 * @param {number} indexNo - Index of the card.
 */
const SummaryCard = ({
    key, 
    color, 
    role, 
    topicsToFocus, 
    experience, 
    questions, 
    description, 
    lastUpdated, 
    onSelect, 
    onDelete,
    indexNo
}) => {

/*
_______________________________________
Function nesting hierarchy:

addPrimaryInfo                                @desc: Primary info: Role and technologies to focus
  -- addRoleInfo                              @desc: i.e Frontend Dev, Backend Dev, with profile, i.e [FD]
  -- addDeleteOption                          @desc: Adds delete option for card.

addSecondaryInfo
  -- addExpYearsAndQuestionCount              @desc: For experience years and no of questions
  -- addDescription                           @desc: Description at the end of card for session
  -- addLastUpdate                            @desc: Last updated date of session.
_______________________________________
*/

const addPrimaryInfo = () => {  /* Primary Info: Role and technologies to focus */

  const addRoleInitials = () => { /* Profile picture like with role initials, i.e Frontend Dev = FD*/
    return (
      <div className="w-12 h-12 bg-[#fff] rounded-lg grid place-content-center text-xl font-semibold"> 
          {role.split(" ")[0][0] + (role.split(" ")[1]?.[0] ?? "") } 
      </div>
      )
  };

  // === Add Delete Option ===

  const addDeleteOption = () => {
    return (
      <div className="w-full duration-200 hidden group-hover:flex justify-end top-4 right-4 absolute z-50"
      onClick={(e) => {
        e.stopPropagation();
        onDelete();
      }}>
        <div 
        className="p-1 px-2 z-50 hover:bg-red-400 rounded-tr-xl bg-red-500">
          <LuTrash className="text-[#fff]"/>
        </div>
      </div>
    );
  };


  /* === Render the whole thing (for primary info) from this point === */

  return (<div 
    id={`summary-card-${indexNo}-primary-info-container`}
    className="p-4 flex gap-4 rounded-xl border-1 border-[#dcd7d779]"
    style={{ backgroundImage: color.bgcolor}}> 

      {addDeleteOption()}

      {addRoleInitials()}

      <div>
        <h2 className="font-semibold">{role}</h2>   {/* Role like Frontend Developer, Backend Dev, etc */}
        <p className="text-sm font-medium">{topicsToFocus}</p> {/* Technologies like ExpressJs, Django, etc */}
      </div>
      
    </div>);
};

// === Add Secondary Info ===

const addSecondaryInfo = () => { /* Secondary info: like Last updated, Experience years and Question count */


  const addExpYearsAndQuestionCount = () => { // Displays experience years and no of questions for a session.
    return (
      <div className="flex gap-3 md:grid-cols-3 text-xs text-nowrap pt-4 font-semibold"> 
        <p className="border-1 p-1 px-2 rounded-full max-w-fit">{parseInt(experience) ? `Experience: ${experience} Years` : "No Experience" }</p>  {/* Shows No Experience for 0 */}
        <p className="border-1 p-1 px-2 rounded-full max-w-fit">{`${questions} Q&As`}</p>
      </div>
    );
  };

  // === Add description at the end ===

  const addDescription = () => (<p className="text-sm mt-2 text-[#9d9da4]">{description}</p>); // Displays session description.


  // === Add Last Update Date ===
  
  const addLastUpdate = () => {
    return (
      <>
      <p className="p-2 right-2 absolute text-[#9d9da4] w-full px-2 text-[0.75rem] top-0 h-full grid place-content-end">{`Updated: ${lastUpdated}`}</p>
        <div id={`last-updated-text-${key}`} className="min-h-5"/>
      </>
    );
  };

  // ____________________

  /* Render the whole thing (for secondary info) from this point */

  return (<div className="w-full h-full flex flex-col items-center">
    <div className="w-full relative left-4">
      {addExpYearsAndQuestionCount()}
      {addDescription()}
    </div>
    
    {addLastUpdate()}
  </div>);
};

/* ___________________________________________________________ */

// Full render of the Summary Card component thing

  return (
    <div 
    id={`summary-card-${indexNo}-container`}
    className="relative bg-[#ffffff99] border-1 border-[#f0e7e7] shadow-xs p-4 pb-4 rounded-2xl flex flex-col gap-2 hover:shadow-md hover:cursor-pointer group duration-200"
    key={key}
    onClick={onSelect}>
      
      {addPrimaryInfo()}

      {addSecondaryInfo()}

      
    </div>
  )
}

export default SummaryCard;
