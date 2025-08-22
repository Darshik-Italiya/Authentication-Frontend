import { useEffect, useState } from "react";
import axios from "axios";

function Homepage() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const gContainer = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "50px",
  };

  const handleLogin = () => {
    window.location.href = "http://127.0.0.1:8000/login";
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/user", {
          withCredentials: true,
        });
        if (res.data.user) {
          setUserData(res.data.user);
        }
      } catch (err) {
        console.log("Not logged in yet");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={gContainer}>
      {!userData ? (
        <button onClick={handleLogin}>Login with Google</button>
      ) : (
        <div>
          <h2>Welcome, {userData.name}!</h2>
          <p>Email: {userData.email}</p>
          <p>Google ID: {userData.sub}</p>
        </div>
      )}
    </div>
  );
}

export default Homepage;
