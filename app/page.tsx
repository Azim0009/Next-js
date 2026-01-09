import React from "react";

const page = () => {
  return (
    <div className="overflow-x-hidden">
      <div className="header flex flex-col md:flex-row items-center justify-evenly gap-4 p-5 md:p-15">
        <b>Booking</b>
        <b>Facilities</b>
        <b>About Us</b>
        <b>Location</b>
        <b>Contact</b>
        <button className="w-[80px] h-[40px] bg-[#24AB70] text-white rounded-full">
          Login
        </button> 
      </div>

      <div className="section1 flex flex-col-reverse md:flex-row items-center justify-evenly gap-10">
        <div className="p-5 md:p-20 text-center md:text-left">
          <div className="w-full md:w-[500px]">
            <b className="text-[35px] md:text-[55px]">
              Find your perfect place to stay
            </b>
          </div>
          <div className="w-full md:w-[400px] mt-[25px]">
            <p className="text-[16px] md:text-[20px] text-gray-500">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="mt-[20px] flex justify-center md:justify-start">
            <img src="/video.png" alt="" />
          </div>
        </div>

        <div>
          <img src="/image.png" alt="" className="w-full max-w-[500px]" />
        </div>
      </div>

      <div className="flex justify-center mt-10 px-4">
        <img src="/searchbutton.png" alt="" className="w-full max-w-[900px]" />
      </div>

      <div className="section2">
        <div className="flex flex-col md:flex-row justify-between p-5 md:p-15 mt-[100px] gap-6">
          <div>
            <b className="text-[25px] md:text-[35px]">
              Our most popular Hotels
            </b>
            <div className="w-full md:w-[420px] mt-[20px]">
              <p className="text-[18px] md:text-[20px] text-gray-500">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
            </div>
          </div>
          <button className="w-[110px] h-[40px] rounded-full bg-[#24AB701A] text-[#24AB70]">
            View All
          </button>
        </div>
      </div>

      <div className="section3 flex flex-col md:flex-row justify-around gap-10 p-5">
        <div className="max-w-[350px]">
          <img src="/image (1).png" alt="" className="w-full" />
          <p className="text-[#24AB70] mt-4">London NW8 7JT England</p>
          <b className="text-[22px] md:text-[27px] block mt-2">
            Danubius Hotel Regents Park
          </b>
          <div className="flex justify-between items-center mt-4">
            <p>$200 Par Night</p>
            <img src="/Group 10.png" alt="" />
          </div>
        </div>

        <div className="max-w-[350px]">
          <img src="/image (2).png" alt="" className="w-full" />
          <p className="text-[#24AB70] mt-4">London NW8 7JT England</p>
          <b className="text-[22px] md:text-[27px] block mt-2">
            The Resident Soho
          </b>
          <div className="flex justify-between items-center mt-4">
            <p>$200 Par Night</p>
            <img src="/Group 10.png" alt="" />
          </div>
        </div>

        <div className="max-w-[350px]">
          <img src="/image (3).png" alt="" className="w-full" />
          <p className="text-[#24AB70] mt-4">London NW8 7JT England</p>
          <b className="text-[22px] md:text-[27px] block mt-2">
            London Bridge Hotel
          </b>
          <div className="flex justify-between items-center mt-4">
            <p>$200 Par Night</p>
            <img src="/Group 10.png" alt="" />
          </div>
        </div>
      </div>

      <div className="section4 flex flex-col md:flex-row justify-around items-center mt-[200px] p-5 gap-10">
        <div className="text-center md:text-left">
          <b className="text-[30px] md:text-[40px] block max-w-[420px]">
            We do our best facilities provide you
          </b>
          <p className="text-gray-500 text-[18px] md:text-[20px] mt-4 max-w-[420px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <button className="mt-8 w-[170px] h-[57px] bg-[#24AB70] text-white rounded-full">
            Contact Now
          </button>
        </div>
        <img src="/im.jpg" alt="" className="w-full max-w-[500px]" />
      </div>

      <div className="section5 flex flex-col md:flex-row justify-around mt-[200px] gap-10 p-5">
        <img src="/image (4).png" alt="" className="w-full max-w-[500px]" />
        <div className="text-center md:text-left">
          <b className="text-[30px] md:text-[40px] block max-w-[420px]">
            Discover our History
          </b>
          <p className="text-gray-500 text-[18px] md:text-[20px] mt-4 max-w-[420px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <p className="text-gray-500 text-[18px] md:text-[20px] mt-6 max-w-[420px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy.
          </p>
          <button className="mt-8 w-[170px] h-[57px] bg-[#24AB70] text-white rounded-full">
            Explore More
          </button>
        </div>
      </div>

      <div className="section6 flex flex-col md:flex-row justify-around items-center mt-[250px] gap-10 p-5">
        <div className="max-w-[630px] text-center md:text-left">
          <p className="text-[16px] text-gray-500">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy.
          </p>
          <b className="text-[25px] block mt-4">Alexandr Ivchenko</b>
          <p className="text-[20px] text-gray-500 mt-2">Businessman</p>
        </div>
        <img src="/Mask Group.png" alt="" className="w-full max-w-[400px]" />
      </div>

      <div className="section7 mt-[150px]">
        <div className="flex justify-center px-4">
          <img src="/map.png" alt="" className="w-full max-w-[1000px]" />
        </div>
        <div className="flex justify-center mt-[-120px] px-4">
          <img
            src="/Contact details.png"
            alt=""
            className="w-full max-w-[600px]"
          />
        </div>
      </div>

      <div className="footer mt-[100px] p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-700">
        <div>
          <p className="mb-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <img src="/as.jpg" alt="" className="w-[120px]" />
        </div>

        <div>
          <b className="block mb-2">Home</b>
          <p>Booking</p>
          <p>Facilities</p>
          <p>Location</p>
          <p>Contact</p>
        </div>

        <div>
          <b className="block mb-2">Help</b>
          <p>About Us</p>
          <p>Help center</p>
          <p>Privacy policy</p>
          <p>FAQs</p>
        </div>

        <div>
          <b className="block mb-2">Get the app</b>
          <p>iOS app</p>
          <p>Android app</p>
        </div>
      </div>
    </div>
  );
};

export default page;
