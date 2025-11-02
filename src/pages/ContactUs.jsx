import React from "react";
import contactPanel from "./Datas/contacnus.png";
import { motion } from "framer-motion";
import { sourceLinks } from "./Datas/Contact";
import { Link } from "react-router";

const ContactUs = () => {
  return (
    <section className=" pb-40 ">
      <div className=" bg-blue-100/40 ">
        <div className="flex gap-5 justify-around items-center mx-auto max-w-7xl  p-10 ">
          <span className="border-slate-300 border h-30 md:h-50 md:mx-10"></span>
          <div className="self-center ">
            <h1 className="md:text-4xl font-bold">Contact Us</h1>
            <p className="md:text-2xl text-slate-500">
              Seamlessly actualize client-based users after out-of-the-box value
              data through frictionless expertise.
            </p>
          </div>
        </div>
      </div>

      <div className=" py-16 px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {sourceLinks.map((items, index) => {
            const Icon = items.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 border border-slate-200 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center justify-between"
              >
                <div className="flex justify-center items-center w-16 h-16  text-blue-600 text-5xl mb-4">
                  <Icon />
                </div>

                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {items.title}
                </h2>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {items.desc}
                </p>

                {/* BUTTON / LINK */}
                <Link
                  to="#"
                  className="bg-blue-600 text-white px-7 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300"
                >
                  {items.butt}
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 max-w-7xl mx-auto px-3 pt-15">
        {/* LEFT: Contact Form / Info */}
        <div className="space-y-6  p-6 shadow-lg  rounded-lg hover:shadow-xl ">
          <h2 className="text-3xl font-bold text-gray-900">
            Talk to Our Sales & Marketing Team
          </h2>

          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-1 text-sm font-medium">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1 text-sm font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1 text-sm font-medium">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* RIGHT: map */}
        <div className="mt-5">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center ">
            Find Us on the Map
          </h3>
          <div className="w-full lg:h-[500px] md:h-[400px] h-[300px] rounded-2xl shadow-2xl">
            <iframe
              title="BeyondTechNepal.Pvt.Ltd"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.72838773307774!2d85.33421657609932!3d27.727961031659074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1957d4429403%3A0x2e8fb4f4cfe35919!2sBeyondtech%20Nepal%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1761732934153!5m2!1sen!2snp"
              style={{ border: 0 }}
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              className="h-full w-full rounded-2xl"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
