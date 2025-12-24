import { Link } from "react-router-dom";
import Header from "./Header";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <>
      <section
        className="w-full h-auto p-4 sm:p-8 rounded-2xl"
        style={{
          backgroundImage: "url('/otherPagesBG.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Header />
        <div className="my-40 font-primary text-secondary">
          <h1 className="text-5xl font-semibold ">Contact Us</h1>
          <div className="flex items-center text-base font-bold mt-4 mb-8">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2 text-xl font-semibold">{">"}</span>
            <span className="text-primary font-semibold border-b-2 border-primary">
              Contact Us
            </span>
          </div>
        </div>
      </section>

      <ContactInfo />
      <ContactForm />
    </>
  );
};

export default Contact;
