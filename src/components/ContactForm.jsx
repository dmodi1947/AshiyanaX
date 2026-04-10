import { formData } from "../data/data";
import Container from "./Container";
import Button from "./Button";

function ContactForm() {
  return (
    <div className="relative top-[-100px]">
      <Container>
        <div className="bg-lightGray sm:p-[40px] p-[20px]">
          
          {/* Heading */}
          <div>
            <h1 className="sm:text-4xl text-2xl uppercase font-bold">
              Request A Callback
            </h1>
            <p className="text-gray mt-[10px] sm:text-base text-sm">
              Submit your contact information and any questions you have in mind
              and we will happily assist you.
            </p>
          </div>

          {/* FORM */}
          <form
            action="https://formsubmit.co/dmodi@gmail.com"
            method="POST"
            className="mt-[20px]"
          >
            {/* Inputs */}
            <div className="grid sm:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] 
            grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-[20px]">
              
              {formData.map((el) => (
                <div key={el.id}>
                  <input
                    className="border-none w-full outline-none p-[10px] bg-[#262626] text-white placeholder:text-gray"
                    type={el.type}
                    name={el.name}
                    placeholder={el.placeholder}
                    required
                  />
                </div>
              ))}
            </div>

            {/* Message */}
            <div className="my-[20px]">
              <textarea
                className="border-none sm:w-[50%] w-full outline-none p-[10px] bg-[#262626] text-white placeholder:text-gray resize-none h-[200px]"
                placeholder="Message"
                name="message"
                required
              ></textarea>
            </div>

            {/* Hidden */}
            <input type="hidden" name="_captcha" value="false" />

            {/* Submit Button */}
            <div>
              <Button type="submit">Submit</Button>
            </div>

          </form>
        </div>
      </Container>
    </div>
  );
}

export default ContactForm;
