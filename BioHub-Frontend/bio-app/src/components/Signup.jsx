
import React, { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen bg-[#efedff] flex items-center justify-center p-4 md:p-8">

      <div className="max-w-[1435px] min-h-[850px] grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(99,72,200,0.20)]">

        {/* LEFT PANEL */}
        <div className="relative min-h-[650px] lg:min-h-full overflow-hidden">

          
          <img
            src="/Images/biohub-researcher.png"
            alt="Scientist researching with a microscope"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-[#101d55]/75" />

          
          <div className="relative z-10 h-full p-8 md:p-12 lg:p-14 text-white">

            
            <h1 className="text-4xl md:text-5xl xl:text-[60px] font-extrabold leading-[1.1] tracking-tight">
              Join the{" "}
              <span className="text-[#7544ff]">BioHub</span>
              <br />
              Community
            </h1>

            <p className="mt-8 text-lg md:text-xl leading-relaxed text-gray-100 max-w-xl">
              Access your dashboard and continue sharing ideas
              that drive the future of Biotechnology.
            </p>

            <div className="mt-14 space-y-10">

              <div className="flex items-center gap-6">
                <div className="w-[74px] h-[74px] md:w-[88px] md:h-[88px] shrink-0 rounded-2xl bg-gradient-to-br from-[#8650ff] to-[#6333ee] flex items-center justify-center shadow-lg shadow-purple-900/30">

                  <svg
                    className="w-9 h-9 md:w-10 md:h-10"
                    fill="none"
                    stroke="white"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M8 13h8M8 17h8" />
                  </svg>

                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-bold">
                    Publish Your Research
                  </h3>

                  <p className="mt-2 text-base md:text-lg text-gray-200">
                    Share your discoveries with the world.
                  </p>
                </div>
              </div>

              {/* Collaboration */}
              <div className="flex items-center gap-6">
                <div className="w-[74px] h-[74px] md:w-[88px] md:h-[88px] shrink-0 rounded-2xl bg-gradient-to-br from-[#8650ff] to-[#6333ee] flex items-center justify-center shadow-lg shadow-purple-900/30">

                  <svg
                    className="w-10 h-10"
                    fill="white"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 2c-2.1 0-6 1.05-6 3.15V19h12v-2.85C22 14.05 18.1 13 16 13ZM8 13c-2.1 0-6 1.05-6 3.15V19h8v-2.85c0-1.3.7-2.3 1.8-3.1C10.7 13.1 9 13 8 13Z" />
                  </svg>

                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-bold">
                    Connect & Collaborate
                  </h3>

                  <p className="mt-2 text-base md:text-lg text-gray-200">
                    Build meaningful connections.
                  </p>
                </div>
              </div>

              {/* Impact */}
              <div className="flex items-center gap-6">
                <div className="w-[74px] h-[74px] md:w-[88px] md:h-[88px] shrink-0 rounded-2xl bg-gradient-to-br from-[#8650ff] to-[#6333ee] flex items-center justify-center shadow-lg shadow-purple-900/30">

                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="white"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                  >
                    <path d="M3 3v18h18" />
                    <path d="m7 14 4-4 4 4 6-7" />
                  </svg>

                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-bold">
                    Track Your Impact
                  </h3>

                  <p className="mt-2 text-base md:text-lg text-gray-200">
                    See how your ideas inspire change.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-white flex items-center justify-center px-6 py-12 md:px-12 lg:px-16 xl:px-[70px]">

          <div className="w-full max-w-[600px]">

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#10101f] tracking-tight">
              Sign up
            </h2>

            <p className="mt-5 mb-8 text-lg md:text-xl text-gray-500">
              Join BioHub and let your knowledge reach the world.
            </p>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label className="block mb-2 text-lg font-medium text-[#171725]">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter Your Full Name"
                  required
                  className="w-full h-[62px] px-5 rounded-xl border border-gray-300 text-lg placeholder:text-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 text-lg font-medium text-[#171725]">
                  Email address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Your Email"
                  required
                  className="w-full h-[62px] px-5 rounded-xl border border-gray-300 text-lg placeholder:text-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block mb-2 text-lg font-medium text-[#171725]">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter Your Password"
                  minLength={8}
                  required
                  className="w-full h-[62px] px-5 rounded-xl border border-gray-300 text-lg placeholder:text-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition"
                />
              </div>

              {/* Signup Button */}
              <button
                type="submit"
                className="w-full h-[66px] rounded-xl bg-gradient-to-r from-[#7040ff] to-[#6936f5] hover:from-[#5d2ce7] hover:to-[#5525d5] text-white text-xl font-semibold transition duration-300 shadow-md hover:shadow-lg"
              >
                Sign up
              </button>

            </form>

            {/* Login */}
            <p className="text-center text-lg mt-7 text-[#151522]">
              Already have an account?{" "}
              <a
                href="/login"
                className="font-semibold text-blue-700 underline hover:text-blue-900"
              >
                Log in
              </a>
            </p>

            {/* Divider */}
            <div className="flex items-center gap-6 my-10">
              <div className="flex-1 h-px bg-gray-300" />
              <span className="text-gray-400 text-lg">or</span>
              <div className="flex-1 h-px bg-gray-300" />
            </div>

            {/* Google Button */}
            <button
              type="button"
              className="w-full h-[66px] rounded-full bg-[#eeeeef] hover:bg-gray-200 text-[#161626] text-lg font-medium flex items-center justify-center gap-4 transition duration-300"
              onClick={() => console.log("Google signup")}
            >
              <span className="text-2xl font-bold text-blue-500">G</span>
              Continue with Google
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Signup;
