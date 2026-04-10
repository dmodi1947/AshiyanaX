import { MdLocalPhone } from "react-icons/md";
import Container from "./Container";

function RequestCallback() {
  return (
    <div className="py-[100px] text-white">
      <Container>
        <div className="flex items-center justify-between gap-[20px] md:flex-row flex-col">
          
          {/* LEFT SIDE */}
          <div className="md:w-[50%] w-full flex items-center gap-[20px] md:flex-row flex-col md:text-left text-center">
            <div className="bg-primary rounded-md p-3">
              <MdLocalPhone className="text-5xl text-[#141414]" />
            </div>
            <div>
              <h2 className="text-2xl uppercase font-bold mb-[10px]">
                Request a Callback
              </h2>
              <p className="text-gray">
                Submit your contact information and any questions you have in
                mind and we will happily assist you.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <form
            action="https://formsubmit.co/dmodi9235@gmail.com"
            method="POST"
            className="md:w-[40%] w-full flex flex-col gap-[10px]"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="p-2 text-black rounded"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="p-2 text-black rounded"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              required
              className="p-2 text-black rounded"
            ></textarea>

            {/* Hidden settings */}
            <input type="hidden" name="_captcha" value="false" />

            <button
              type="submit"
              className="bg-primary text-black font-bold py-2 rounded hover:opacity-80"
            >
              Send Message
            </button>
          </form>

        </div>
      </Container>
    </div>
  );
}

export default RequestCallback;