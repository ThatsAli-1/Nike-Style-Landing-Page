import { star } from "../assets/icons";
const PopularProductCard = ({ imgURL, name, price }) => {
  return (
    <card className="flex flex-1 w-full max-sm:w-full 
    flex-col">
      <img src={imgURL} alt={name} className="w-[280px] h-[280px]"/>
      
      <div className="flex justify-start gap-2.5 items-center mt-8 ">
        <img src={star} width={24} height={24}/>
        <span className="font-montserrat text-slate-gray leading-normal">(4.5)</span>
      </div>
      
      <div className="text-2xl font-semibold font-montserrat leading-normal">
        <p className="my-3">{name}</p>
        <p className="text-coral-red">{price}</p>
      </div>
      
    </card>
  );
};

export default PopularProductCard;
