import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const nav = useNavigate();

  // user data state
  const [userData, setUserData] = useState(null);

  // loading state
  const [loading, setLoading] = useState(true);

  // fetch user
  const handleUserData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/me",
        {
          withCredentials: true,
        }
      );

      setUserData(res.data?.data);

    } catch (error) {
      console.log(error.message);

      // optional login redirect
      nav("/login");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleUserData();
  }, []);

  // redirect based on role
  useEffect(() => {

    if (loading) return;

    if (!userData) return;

    if (userData.role === "student") {
      nav("/student/dashboard");

    } else if (userData.role === "instructor") {
      nav("/instructor/dashboard");

    } else if (userData.role === "admin") {
      nav("/admin/dashboard");
    }

  }, [userData, loading, nav]);

  // loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <h1 className="text-2xl font-semibold animate-pulse">
          Loading Dashboard...
        </h1>
      </div>
    );
  }

  // fallback UI
  return (
    <div className="min-h-screen flex justify-center items-center">
      <h1>Redirecting...</h1>
    </div>
  );
};

export default Dashboard;