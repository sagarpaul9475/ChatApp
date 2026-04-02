import { Link } from "react-router-dom";
import hero from "../assets/hero.png";
import { useAuth } from "../context/authContext";

const Hero = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section className="bg-gray-900 text-white">
      <div className="grid max-w-7xl px-4 py-8 mx-auto lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Content */}
        <div className="mr-auto place-self-center lg:col-span-7">
          <h1 className="max-w-2xl mb-4 text-4xl font-extrabold leading-tight">
            Swift Chat: Instant Connections, Effortless Conversations
          </h1>

          <p className="max-w-2xl mb-6 font-light text-gray-400 lg:mb-8 md:text-lg">
            Connect seamlessly and chat effortlessly. Elevate your communication 
            experience with our intuitive chat application!
          </p>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap">
            {!isAuthenticated && (
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded"
              >
                Login
                <svg
                  className="w-5 h-5 ml-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 
                    010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 
                    11H3a1 1 0 110-2h11.586l-4.293-4.293a1 
                    1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            )}

            {isAuthenticated && (
              <Link
                to="/chathome"
                className="inline-flex items-center justify-center px-5 py-2 bg-green-600 hover:bg-green-700 rounded"
              >
                Chat Home
                <svg
                  className="w-5 h-5 ml-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 
                    010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 
                    11H3a1 1 0 110-2h11.586l-4.293-4.293a1 
                    1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            )}

            {!isAuthenticated && (
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-5 py-2 border border-gray-500 hover:bg-gray-700 rounded"
              >
                Register
              </Link>
            )}
          </div>
        </div>

        {/* Right Image */}
        <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
          <img
            src={hero}
            alt="hero"
            className="w-full max-w-md mix-blend-lighten"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;