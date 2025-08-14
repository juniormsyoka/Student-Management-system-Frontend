import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Accomodation.css"; // External CSS for styling

const Accommodation = () => {
  const [accommodations, setAccommodations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAccommodations = async () => {
      try {
        const response = await axios.get("https://localhost:44324/Accomodation/StudentsAccommodationInformation");
        setAccommodations(response.data); // Ensure response.data is an array
      } catch (err) {
        setError("Failed to fetch accommodation data.");
        console.error("Error fetching accommodations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAccommodations();
  }, []);

  if (loading) return <p>Loading accommodations...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="accommodation-container">
      <h2 className="title">Student Accommodation</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Hostel Name</th>
              <th>Room Number</th>
              <th>Bed Status</th>
            </tr>
          </thead>
          <tbody>
            {accommodations.map((acc, index) => (
              <tr key={index} className={acc.bedStatus === "Occupied" ? "occupied" : "available"}>
                <td>{acc.hostelName}</td>
                <td>{acc.roomNumber}</td>
                <td>{acc.bedStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Accommodation;
