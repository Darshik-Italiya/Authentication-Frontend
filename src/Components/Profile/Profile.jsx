import React, { useEffect, useState } from "react";
import api from "../services/api";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/me");
        setUser(response.data.user);
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    fetchUser();
  }, []);

  if (!user) {
    return <h2 className="text-white">Loading...</h2>;
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-96 text-center">
        <img
          src={user.picture}
          alt="Profile"
          className="rounded-full w-24 h-24 mx-auto mb-4"
        />
        <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
        <p className="text-gray-300">{user.email}</p>
      </div>
    </div>
  );
};

export default Profile;
