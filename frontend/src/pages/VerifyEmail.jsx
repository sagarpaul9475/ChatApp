import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/authContext";

const VerifyEmail = () => {
  const { id, token } = useParams();
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, checkAuth } = useAuth();
  const navigate = useNavigate();

  // Check auth on mount
  useEffect(() => {
    const init = async () => {
      await checkAuth();
      if (isAuthenticated) navigate("/");
    };
    init();
  }, [isAuthenticated, navigate, checkAuth]);

  // Verify email
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // ✅ FIX: complete URL with token
        const response = await axios.get(
          `/api/user/${id}/verify/${token}`
        );

        toast.success(response.data.message);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Verification failed"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id && token) {
      fetchData();
    }
  }, [id, token]);

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col items-center justify-center">
      {/* Loader */}
      {loading && (
        <div className="mb-10 flex flex-col items-center">
          <svg
            aria-hidden="true"
            className="w-16 h-16 animate-spin fill-indigo-500 text-gray-600"
            viewBox="0 0 100 101"
            fill="none"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 
              0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 
              0.59082 100 22.9766 100 50.5908Z"
              fill="currentColor"
            />
          </svg>
          <span className="my-4 text-lg">Verifying...</span>
        </div>
      )}

      {/* Success Message */}
      {!loading && (
        <span className="my-4 text-xl font-medium text-center">
          Email verified successfully 🎉
        </span>
      )}

      {/* Login Button */}
      {!loading && !isAuthenticated && (
        <Link
          to="/login"
          className="inline-flex items-center justify-center px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded text-white"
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
    </div>
  );
};

export default VerifyEmail;