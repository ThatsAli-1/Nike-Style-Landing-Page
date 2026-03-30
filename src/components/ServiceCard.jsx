const ServiceCard = ({ imgURL, label, subtext }) => {
  return (
    <div className="flex-1 w-full shadow-3xl rounded-[20px] px-10 py-16
    sm:w-[350px] sm:min-w-[350px]">
      <div className="bg-coral-red rounded-full w-11 h-11 flex justify-center items-center ">
        <img src={imgURL} alt={label} width={24} height={24} 
         />
      </div>
        
        <h3 className="font-montserrat font-bold text-3xl mt-5 leading-normal">{label}</h3>
        <p className="text-slate-gray mt-3 break-words font-montserrat text-lg leading-normal">{subtext}</p>
      
    </div>
  );
};

export default ServiceCard;
