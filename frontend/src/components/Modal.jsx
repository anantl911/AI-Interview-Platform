import React from 'react'

const Modal = (
  {children, isOpen, title, onClose, hideHeader}
) => {
  return ( isOpen && 
    <div className="fixed z-51 inset-0 w-full h-full flex justify-center items-center bg-black/40">
      <div className="relative bg-[#ffffff] shadow-md min-w-[20vw] mx-6 xs:mx-0 xs:min-w-[32vw] rounded-lg">

      {/* Modal Header */}
      {!hideHeader && <div id="modal-header">  {/* To be removed later. Unused */}
        <h3>{title}</h3>
      </div>}
      
      {/* Modal Delete Btn: Top right cross/close btn */}
      <div className="w-full absolute top-0 flex justify-end p-5 pb-0">
        <button
          type="button"
          className="hover:cursor-pointer hover:text-gray-300 duration-200 text-gray-400"
          onClick={onClose}
        >
          <svg
            className="w-3 h-3 "
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1l6 6m0 0l6 6M7 7l6-6M7 7l-6 6"
            />
          </svg>
        </button>
      </div>

      <div>
        {children}
      </div>
      
      </div>
    </div>
  )
};

export default Modal;
