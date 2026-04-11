import image1 from "../Assets/Villa.jpg";
import image2 from "../Assets/Apartment.jpg";
import image3 from "../Assets/hotel-apartment.jpg";
import image4 from "../Assets/commercial-1.jpg";

import experienceIcon from "../Assets/experience-iconnn.png";
import trustIcon from "../Assets/trust-icon.png";
import varietyIcon from "../Assets/variety-icon.png";

import phone from "../Assets/phone.png";
import email from "../Assets/email.png";
import location from "../Assets/location-1.png";

import villa1 from "../Assets/Villa1.jpg";
import villa2 from "../Assets/villa2.jpg";
import villa3 from "../Assets/villa3.jpeg";
import villa4 from "../Assets/villa4.jpeg";

import apartment1 from "../Assets/apartemn1.jpg";
import apartment2 from "../Assets/apartemn2.jpg";
import apartment3 from "../Assets/apartemn3.jpg";
import apartment4 from "../Assets/apartemn4.jpeg";

import hotelApartment1 from "../Assets/tower1.jpeg";
import hotelApartment2 from "../Assets/towe2.jpg";
import hotelApartment3 from "../Assets/towe3.jpg";
import hotelApartment4 from "../Assets/tower4.jpg";

import commercial1 from "../Assets/commercial1.jpg";
import commercial2 from "../Assets/commercial2.jpeg";
import commercial3 from "../Assets/commercial3.jpg";
import commercial4 from "../Assets/commercial4.jpg";

import {
  FaFacebookSquare,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

export const projectsData = [
  {
    id: 1,
    title: "RESIDENTIAL BUILDINGS",
    description: "Find comfort, peace, and a place you can truly call home.",
    image: image1,
    to: "/projects/residential",
  },
  {
    id: 2,
    title: "COMMERCIAL BUILDINGS",
    description: "Spaces designed to grow your business and success.",
    image: image2,
    to: "/projects/commercial",
  },
  {
    id: 3,
    title: "INDUSTRIAL BUILDINGS",
    description: "Built for productivity, efficiency, and large-scale operations.",
    image: image3,
    to: "/projects/industrial",
  },
  {
    id: 4,
    title: "SPECIAL PURPOSE BUILDINGS",
    description: "Tailored spaces for unique needs and specialized experiences.",
    image: image4,
    to: "/projects/specialpurpose",
  },
 
];

export const headerData = [
  { id: 1, title: "Home", to: "/" },
  { id: 2, title: "Projects", to: "/projects" },
  { id: 3, title: "About", to: "/about" },
  { id: 4, title: "Contact", to: "/contact" },
];

export const clientTestimonialsData = [
  {
    id: 1,
    number: "100+",
    title: "Clients",
    description:
      "Proudly serving a huge number of satisfied clients from different parts of india",
  },

  {
    id: 2,
    number: "30",
    title: "Projects",
    description:
      "Consultancy in many real estate projects of all types all over the country",
  },

  {
    id: 3,
    number: "6",
    title: "Years",
    description:
      "Happy to have a experience throughout the years in real estate field",
  },
];

export const aboutUsData = [
  {
    id: 1,
    title: "Experience",
    image: experienceIcon,
    description:
      "5 years+ experience.",
    bgColor: "#222222",
  },
  {
    id: 2,
    title: "Trust",
    image: trustIcon,
    description:
      "won the trust of customer with our work",
    bgColor: "#141414",
  },

  {
    id: 3,
    title: "Variety",
    image: varietyIcon,
    description:
      "residential buildings, commercial buildings, industrial buildings and special buildings",
    bgColor: "#222222",
  },
];

export const footerIcons = [
  {
    id: 1,
    icon: FaFacebookSquare,
    link: "https://www.facebook.com/dharmendar.modi.5",
  },
  {
    id: 2,
    icon: FaInstagram,
    link: "https://www.instagram.com/dharmendramodi1947?igsh=MXNycm5sMG1uNmh1OQ==",
  },
  {
    id: 3,
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/dharmendrakumarmodi",
  },
  {
    id: 4,
    icon: FaTwitter,
    link: "https://x.com/d_modi1947",
  },
];

export const formData = [
  {
    id: 1,
    name: "firstName",
    type: "text",
    placeholder: "First Name",
  },
  {
    id: 2,
    name: "lastName",
    type: "text",
    placeholder: "Last Name",
  },

  {
    id: 3,
    name: "phone",
    type: "number",
    placeholder: "Your Phone",
  },

  {
    id: 4,
    name: "email",
    type: "email",
    placeholder: "Your Email (optional)",
  },
];

export const contactInfoData = [
  { id: 1, title: "+91 8252514056", image: phone },
  { id: 2, title: "dmodi9235@gmail.com", image: email },
  { id: 3, title: "westbengal, india", image: location },
];

export const residentialData = [
  {
    id: 1,
    image: villa1,
    title: "Residential 1",
    discount: "10%",
    Installment: 5,
    location: "Mumbai, India"
  },

  {
    id: 2,
    image: villa2,
    title: "Residential 2 ",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 3,
    image: villa3,
    title: "Residential 3",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 4,
    image: villa4,
    title: "Residential 4",
    discount: "5%",
    Installment: 5,
  },

  


  
];

export const apartmentsData = [
  {
    id: 1,
    image: apartment1,
    title: "apartment 1",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 2,
    image: apartment2,
    title: "apartment 2",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 3,
    image: apartment3,
    title: "apartment 3",
    discount: "5%",
    Installment: 5,
  },

  {
    id: 4,
    image: apartment4,
    title: "apartment 4",
    discount: "5%",
    Installment: 5,
  },

 

  
];

export const hotelApartmentsData = [
  {
    id: 1,
    image: hotelApartment1,
    title: "special 1",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 2,
    image: hotelApartment2,
    title: "special 2",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 3,
    image: hotelApartment3,
    title: "special 3",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 4,
    image: hotelApartment4,
    title: "special 4",
    discount: "10%",
    Installment: 5,
  },

  
];

export const commercialData = [
  {
    id: 1,
    image: commercial1,
    title: "commercial 1",
    discount: "30%",
    Installment: 5,
  },

  {
    id: 2,
    image: commercial2,
    title: "commercial 2",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 3,
    image: commercial3,
    title: "commercial 3",
    discount: "10%",
    Installment: 5,
  },

  {
    id: 4,
    image: commercial4,
    title: "commercial 1",
    discount: "10%",
    Installment: 5,
  },

  
];



export const industrialData = apartmentsData.map(el => ({...el, title: `Industrial ${el.title}`}));

export const specialPurposeData = hotelApartmentsData.map(el => ({...el, title: `Special Purpose ${el.title}`}));
