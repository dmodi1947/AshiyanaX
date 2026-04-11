import { Link, useParams } from "react-router-dom";
import {
  apartmentsData,
  commercialData,
  industrialData,
  residentialData,
  specialPurposeData,
} from "../data/data";

import HeroSection from "../components/heroSection/HeroSection";
import Container from "../components/Container";
import Button from "../components/Button";

import villa from "../Assets/Villa.jpg";
import apartment from "../Assets/Apartment.jpg";
import hotelApartment from "../Assets/hotel-apartment.jpg";
import commercial from "../Assets/commercial-1.jpg";
import medical from "../Assets/medical.jpg";

function Single() {
  const { id } = useParams();
  let data, image;

  switch (id) {
    case "residential":
      data = residentialData;
      image = villa;
      break;

    case "apartment":
      data = apartmentsData;
      image = apartment;
      break;

    case "commercial":
      data = commercialData;
      image = commercial;
      break;

    case "industrial":
      data = industrialData;
      image = hotelApartment;
      break;

    case "specialpurpose":
      data = specialPurposeData;
      image = medical;
      break;

    default:
      data = null;
      image = "";
      break;
  }

  return (
    <div>
      <HeroSection page={`Projects > ${id}`} image={image} />

      <Container>
        {data ? (
          <div
            className="relative top-[-100px] text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]"
          >
            {data.map((el) => {
              return (
                <Link key={el.id} to={`/property/${id}/${el.id}`}>
                  <div
                    data-aos="fade-up"
                    data-aos-duration="3000"
                    className="relative mx-auto bg-[#262626] transition-all cursor-pointer hover:scale-105"
                  >
                    <div
                      className="absolute top-[20px] left-[50%] translate-x-[-50%] bg-[#262626] flex items-center 
                      w-[75%] sm:text-sm text-xs"
                    >
                      <p className="bg-primary p-[5px] w-[50%] text-center">
                        Unit Price
                      </p>
                      <p className="p-[5px] w-[50%] text-center">
                        1000 - 12000
                      </p>
                    </div>

                    <img
                      src={el.image}
                      alt={el.title}
                      className="w-full h-[250px] object-cover"
                    />

                    <div className="p-[20px]">
                      <h2 className="sm:text-xl font-bold py-[10px]">
                        {el.title}
                      </h2>

                      <div className="py-[10px] text-xs flex items-center justify-between border-t border-gray">
                        <p>{el.discount} Down Payment</p>
                        <p>{el.Installment} Years Installment</p>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-white p-[20px] text-center flex flex-col items-center gap-[20px]">
            <h2 className="text-2xl uppercase font-bold">
              Category Not Found
            </h2>

            <Link to="/" replace>
              <Button>Go To Home!</Button>
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
}

export default Single;