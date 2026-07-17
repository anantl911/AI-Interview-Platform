export const isInputFilled = (inputs) => {
        let inputFilled = true;
        inputs.forEach(input => inputFilled = inputFilled && (input !== "" && input !== " "));
        return inputFilled;
}

export const showError = (errorMessage, errorStatus, setErrorStatus) => {
    if(errorStatus.isError){
        return null;
    }
    
    setErrorStatus(
    { isError: true, 
      message: errorMessage
    });
    
    setTimeout(() => {
        setErrorStatus( {isError: false, message: "" });
    }, 3000);

};