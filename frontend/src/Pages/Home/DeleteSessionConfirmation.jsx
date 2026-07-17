
const DeleteSessionConfirmation = ({deleteSession}) => {
  return (
    <div className="p-4">
        <h2
        className="text-xl font-semibold">Are you sure?</h2>

        <div className="flex justify-center">
          <p className="mt-1 max-w-120">
            Once a session is deleted, it can't be recovered. To confirm deletion, click on the button.
          </p>
        </div>

        <div className="mt-4 w-full flex justify-center">
        <button
        className="bg-[#ff0f0f] hover:bg-[#b61818b3] duration-200 hover:cursor-pointer rounded-lg text-nowrap text-[#ffffff] px-4 py-1"
        onClick={deleteSession}>
          Delete
        </button>
        </div>
    </div>
  )
}

export default DeleteSessionConfirmation;
