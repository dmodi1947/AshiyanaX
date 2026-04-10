import { useParams } from "react-router-dom";
import {
  residentialData,
  commercialData,
  industrialData,
  specialPurposeData,
} from "../data/data";
import Container from "../components/Container";

function PropertyDetails() {
  const { type, id } = useParams();

  let dataArray;

  // Select correct data
  switch (type) {
    case "residential":
      dataArray = residentialData;
      break;
    case "commercial":
      dataArray = commercialData;
      break;
    case "industrial":
      dataArray = industrialData;
      break;
    case "specialpurpose":
      dataArray = specialPurposeData;
      break;
    default:
      dataArray = null;
  }

  // Invalid type
  if (!dataArray) {
    return (
      <h1 className="text-white text-center mt-10">
        Invalid Property Type
      </h1>
    );
  }

  // Find property by id
  const property = dataArray.find(
    (item) => item.id === Number(id)
  );

  // Not found
  if (!property) {
    return (
      <h1 className="text-white text-center mt-10">
        Property Not Found
      </h1>
    );
  }

  return (
    <div className="bg-lightGray text-white py-[80px]">
      <Container>
        <div className="max-w-[800px] mx-auto">

          {/* Image */}
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-[400px] object-cover rounded"
          />

          {/* Title */}
          <h1 className="text-3xl font-bold mt-[20px]">
            {property.title}
          </h1>

          {/* Discount */}
          <p className="text-gray mt-[10px]">
            💰 Discount: {property.discount}
          </p>

          {/* Installment */}
          <p className="text-gray mt-[10px]">
            📅 Installment: {property.Installment} years
          </p>

          {/* Location (Dynamic 🔥) */}
          <p className="text-gray mt-[10px]">
            📍 Location: {property.location || "India"}
          </p>

          {/* Back Button */}
          <button
            onClick={() => window.history.back()}
            className="mt-[20px] bg-primary text-white px-4 py-2 rounded hover:opacity-80"
          >
            Back to Category
          </button>

        </div>
      </Container>
    </div>
  );
}

export default PropertyDetails;