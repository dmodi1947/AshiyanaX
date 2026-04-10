import { Link } from "react-router-dom";
import { footerIcons, headerData } from "../data/data";
import Container from "./Container";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="bg-secondary text-white py-[50px]">
        <Container>
          <div className="border-t border-[#b9bbbd] flex lg:gap-[10px] gap-[20px] py-[40px] lg:flex-nowrap flex-wrap">
            
            {/* MENU */}
            <ul className="w-[100%] py-[10px]">
              <h2 className="text-xl uppercase font-bold mb-[20px]">Menu</h2>
              {headerData.map((el) => {
                return (
                  <li
                    key={el.id}
                    className="relative text-gray text-sm mb-[10px] hover:text-primary transition-all hover:translate-x-[10px]"
                  >
                    <Link to={el.to}>{el.title}</Link>
                  </li>
                );
              })}
            </ul>

            {/* ABOUT */}
            <div className="w-[100%] py-[10px]">
              <h2 className="text-xl uppercase font-bold mb-[20px]">
                Who we are?
              </h2>
              <p className="text-gray text-sm">
                Apna Aashiyana is a modern real estate platform designed to help people find their dream homes with ease and confidence. It is not just a collection of properties, but a space where individuals discover comfort, lifestyle, and a place they can truly call their own.
              </p>
            </div>

            {/* SOCIAL */}
            <div className="w-[100%] py-[10px]">
              <h2 className="text-xl uppercase font-bold mb-[20px]">
                Follow Us
              </h2>

              <div className="flex items-center gap-[10px]">
                {footerIcons.map((el) => {
                  const Icon = el.icon;
                  return (
                    <a
                      key={el.id}
                      href={el.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon className="text-2xl hover:text-primary hover:scale-110 transition duration-300" />
                    </a>
                  );
                })}
              </div>
            </div>

            

          </div>
        </Container>
      </div>

      {/* COPYRIGHT */}
      <div className="bg-lightGray text-gray py-[30px]">
        <Container>
          <p className="text-center text-sm">
            © {currentYear} Apna Aashiyana. All rights reserved.
          </p>
        </Container>
      </div>
    </>
  );
}

export default Footer;