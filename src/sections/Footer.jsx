import { footerLinks, socialMedia } from "../constants";
import { footerLogo } from "../assets/images";
import { copyrightSign } from "../assets/icons";
const Footer = () => {
  return (
    <section className="max-container text-white">
      <div className="flex justify-between items-start gap-20 flex-wrap max-lg:flex-col">
        <div className="flex flex-col items-start">
          <a href="/">
            <img src={footerLogo} alt="Nike Logo" width={150} height={46} />
          </a>
          <p className="text-white-400 mt-6 text-base leading-7 font-montserrat sm:max-w-sm">
            Get shoes ready for the new term at your nearest Nike store. Find
            Your perfect Size In Store. Get Rewards
          </p>

          <div className="flex items-start gap-5 mt-8">
            {socialMedia.map((social) => (
              <div
                className="flex justify-center items-center w-12 h-12 bg-white rounded-full"
                key={social.alt}
              >
                <img src={social.src} alt={social.alt} width={24} height={24} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-1 justify-between lg:gap-10 gap-20 flex-wrap">
          {footerLinks.map((item) => (
            <div>
              <h4 className="font-montserrat text-2xl leading-normal font-medium mb-6 ">{item.title}</h4>

              <ul className="flex flex-col items-start">
                {item.links.map((link) => (
                  <li className="text-white-400 hover:text-slate-gray  mt-3 text-lg font-montserrat">
                    <a href={link.link}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between  mt-24 text-white-400 font-montserrat
      max-sm:flex-col max-sm:items-center">
        <div className="flex flex-1 justify-start gap-2 items-center font-montserrat cursor-pointer">
          <img src={copyrightSign} alt="Copyright-sign" />
          <p>Copyright. All rights reserved</p>
        </div>

        <p className="font-montserrat cursor-pointer">Terms & Conditions</p>
      </div>
    </section>
  );
};

export default Footer;
