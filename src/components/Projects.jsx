import { Link } from "react-router-dom";
import { projectsData } from "../data/data";
import Button from "./Button";
import Container from "./Container";

function Projects() {
  return (
    <div className="bg-lightGray text-white py-[80px]">
      <Container>
        <div className="font-bold">
          <h3 className="text-center uppercase font-bold sm:text-xl text-lg">
            APNA ASHIYANA
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] mt-[40px]">
            {projectsData.map((p) => {
              return (
                <div
                  key={p.id}
                  data-aos="fade-up"
                  data-aos-duration="3000"
                  className="bg-[#262626] hover:bg-[#333333] w-full min-h-[400px] cursor-pointer hover:scale-105 transition duration-300"
                >
                  {/* ✅ Image click → category page */}
                  <Link to={p.to}>
                    <img
                      src={p.image}
                      alt={p.description}
                      className="w-full sm:h-[300px] h-[250px] object-cover"
                    />
                  </Link>

                  <div className="p-[20px]">
                    <h4 className="uppercase text-xl font-bold">
                      {p.title}
                    </h4>

                    <p className="my-[20px] text-gray md:text-base text-sm">
                      {p.description}
                    </p>

                    {/* ✅ Button click → category page */}
                    <Link to={p.to}>
                      <Button>See More!</Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Projects;