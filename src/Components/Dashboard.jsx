import React ,{useEffect, useState}from "react";
import { decodeJwt } from './jwtUtils';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getStudentsRankingInformation } from "./Services/Results";
import { FaUserGraduate, FaChartLine, FaBook, FaMedal, FaStar, FaCalendarAlt } from "react-icons/fa";
import "./dashboard.css";
//import { useEffect } from "react";

 


const Dashboard = () => {
  const user = {
    name: "Jane Doe",
    grade: "A",
    rank: 1,
    totalMarks: 480,
    recentActivities: [
      { activity: "Viewed Exam Results", date: "2024-06-10" },
      { activity: "Updated Profile", date: "2024-06-08" },
      { activity: "Checked Accommodation", date: "2024-06-05" },
    ],
  };
  const [rankInfo, setRankInfo]=useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();


useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getStudentsRankingInformation(navigate);
        setRankInfo(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load ranking info", error);
      }
    };

    fetchData();
  }, [navigate]);

  useEffect(() => {
  const token = sessionStorage.getItem("authToken");
  if (token) {
    const decoded = decodeJwt(token);
    console.log("Decoded JWT:", decoded); 


    const username =
      decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];

    if (username) {
      setUsername(username);
    }
    else {
      console.warn("Username not found in token");
    }
  }
}, []);


  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/Students" className="nav-link logout">Previous page</Link>
      </nav>
      <header className="dashboard-header">
        <h1>Welcome back, @{username}!</h1>
        <p>Your personalized student dashboard</p>
      </header>

      {rankInfo.length > 0 ? (
        rankInfo.map((user, index) => (
          <div className="dashboard-cards-container" key={index}>
            <div className="dashboard-card">
              <FaMedal className="dashboard-icon gold" />
              <h2>Rank</h2>
              <p>{user.rank}</p> {/* Replace with actual rank if available */}
            </div>
            <div className="dashboard-card">
              <FaChartLine className="dashboard-icon blue" />
              <h2>Grade</h2>
              <p>{user.grade}</p>
            </div>
            <div className="dashboard-card">
              <FaBook className="dashboard-icon green" />
              <h2>Total Marks</h2>
              <p>{user.totalScore}</p>
            </div>
            <div className="dashboard-card">
              <FaStar className="dashboard-icon purple" />
              <h2>Subject 1</h2>
              <p>{user.subject1Score}</p>
            </div>
            <div className="dashboard-card">
              <FaStar className="dashboard-icon purple" />
              <h2>Subject 2</h2>
              <p>{user.subject2Score}</p>
            </div>
            <div className="dashboard-card">
              <FaStar className="dashboard-icon purple" />
              <h2>Subject 3</h2>
              <p>{user.subject3Score}</p>
            </div>
            <div className="dashboard-card">
              <FaCalendarAlt className="dashboard-icon gray" />
              <h2>Exam Date</h2>
              <p>{new Date(user.examDate).toLocaleDateString()}</p>
            </div>
          </div>
        ))
      ) : (
        <p>Loading your ranking information...</p>
      )}

      <section className="dashboard-activity">
        <h2>Recent Activity</h2>
        <ul>
          {user.recentActivities.map((item, idx) => (
            <li key={idx}>
              <span className="activity">{item.activity}</span>
              <span className="date">{item.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Dashboard;


