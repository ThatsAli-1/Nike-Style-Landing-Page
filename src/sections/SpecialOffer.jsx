import { arrowRight } from "../assets/icons";
import { offer } from "../assets/images";
import Button from "../components/Button";
const SpecialOffer = () => {
  return (
    <section className="max-container flex justify-between items-center gap-10
     max-xl:flex-col-reverse ">
      
      <div className="flex-1">
        <img src={offer}
        width={773} 
        height={687}
        className="object-contain w-full"
        />
        
      </div>

      <div className="flex-1 flex flex-col">
        <h2 className="text-4xl font-bold font-montserrat">
          <span className="text-coral-red">Special </span>
          Offer
        </h2>
        <p className="info-text mt-4">
          Embark on a shopping journey that redefines your experience with
          unbeatable deals. From premier selections to incredible savings, we
          offer unparalleled value that sets us apart.
        </p>

        <p className="info-text mt-6">
          Navigate a realm of possibilities designed to fulfill your unique
          desires, surpassing the loftiest expectations. Your journey with us is
          nothing short of exceptional.
        </p>

        <div className="flex flex-wrap gap-4 mt-11">
          <Button label="Shop now" iconURL={arrowRight} />
          <Button label="Learn more" backgroundColor={"bg-white"} borderColor={"border-slate-gray"} textColor={"text-slate-gray"} />
        </div>
      </div>

      

    </section>
  );
};

export default SpecialOffer;
