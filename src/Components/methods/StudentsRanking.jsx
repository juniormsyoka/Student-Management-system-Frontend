import React from 'react';
import './StudentsRanking.css'
import { useQuery } from '@tanstack/react-query';

function StudentsRanking() {
  const getStudentsRanking = async () => {
    const StudentsRanking_URL = "https://localhost:44324/api/RankingStudent/Studentsranking";

    try {
      const response = await fetch(StudentsRanking_URL, {
        method: "GET",
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Fetched Data:", data); // Verify fetched data
      return data;
    } catch (error) {
      console.error("Error fetching data:", error);
      throw error;
    }
  };

  const { data: studentsRanking, isLoading, isError, error } = useQuery(
    ['studentsRanking'], // Unique query key
    getStudentsRanking, // Fetch function
    { retry: 1 } // Retry once on failure
  );

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error fetching data: {error.message}</p>;
  }

  return (
    <div>
      <h1>Student Results</h1>
        
      

  {studentsRanking && studentsRanking.length > 0 ? (
    <div className="studentResult-Section">
      <table className="studentResult-Table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Rank</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {studentsRanking.map((rankInfo, index) => (
            <tr key={index}>
              <td>{rankInfo.first_name} {rankInfo.last_name}</td>
              <td>{rankInfo.rank}</td>
              <td>{rankInfo.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <p>No results posted.</p>
  )}
    </div>
  );
}

export default StudentsRanking;
