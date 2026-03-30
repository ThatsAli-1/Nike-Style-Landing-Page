import Button from "../components/Button";

const Subscribe = () => {
  return (
    <section
      id="contact-us"
      className="max-container flex justify-between items-center max-lg:flex-col gap-10"
    >
      <h2 className="text-4xl font-palanquin font-bold leading-[68px] lg:max-w-md">
        Sign Up for
        <span className="text-coral-red"> Updated </span>& Newsletter
      </h2>

      <div className="lg:max-w-[40%] w-full flex items-center gap-5 p-2.5 sm:border
      sm:border-slate-gray rounded-full max-sm:flex-col">
        <input
          type="text"
          className="input"
          placeholder="subscribe@nike.com"
        />
        <div className="flex items-center max-sm:justify-end max-sm:w-full">
          <Button label="Sign Up" fullWidth />
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
