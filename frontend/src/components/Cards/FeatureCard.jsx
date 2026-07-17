

const FeatureCard = ({title, description, index}) => {
    return(
    <div id={`card-${index+1}`} key={`feature-${index+1}`} className="bg-[#fefdf6] shadow-sm w-fit p-4 px-8 hover:scale-101 select-none hover:shadow-md duration-100 flex flex-col gap-2 border-1 border-[#e170006c] rounded-xl">
        <h2 className="text-xl font-medium">{title}</h2>
        <p className="min-w-60 max-w-80">{description}</p>
    </div>);
}

export default FeatureCard;