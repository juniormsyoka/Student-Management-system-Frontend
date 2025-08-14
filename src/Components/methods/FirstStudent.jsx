import React, {useState} from 'react';
import './FirstStudent.css'
import { useQuery } from '@tanstack/react-query';

function FirstStudent(){

    
    const getFirstStudent= async()=>{
        const FirstStudent_URL="https://localhost:44324/FirstStudent/FirstStudentInfo"
    
         try{
          const response = await fetch(FirstStudent_URL,
            {method:"GET",}
          );
          if(response.ok){
          /*  toast.success('fetch success!!') */
            const data=await response.json();
            return data;
            //setFirstStudentResult(data);
            console.log(data);
          }else{
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
         }catch(error){
            throw(error);
         }
        }

    const { data: firstStudentResult, isLoading, isFetching, isFetched, error } = useQuery(
        ['firstStudent'], // Unique key for caching
        getFirstStudent, // The fetch function
        { retry: 2 } // Optionally, set retry behavior
      );

      if (isLoading) {
        return <p>Loading...</p>;
      }
    
      // Handling the fetching state (when the query is still in progress)
      if (isFetching) {
        return <p>Fetching updated data...</p>;
      }
    
      // Handling any error from the fetch request
      if (error) {
        return <p>Error fetching data: {error.message}</p>;
      }
    


        return(
        <div>
      {/* Display fetched result here */}
      {firstStudentResult ? (
     <div className='firstStudent-Section'>
         <div className='FirstStudent-Info'>
      <p><strong>Name:</strong> {firstStudentResult.first_name} {firstStudentResult.last_name}</p>
      <p><strong>Gender:</strong> {firstStudentResult.gender}</p>
      <p><strong>Rank:</strong> {firstStudentResult.rank}</p>
      <p><strong>Grade:</strong> {firstStudentResult.grade}</p>
      <p><strong>Total Marks:</strong> {firstStudentResult.total}</p>
    </div>

        <div className='FirstStudent-ExamRecords'>
        <h3>Exam Records:</h3>
<ul>
  {firstStudentResult.examRecords && Array.isArray(firstStudentResult.examRecords) ? (
  firstStudentResult.examRecords.map((record, index) => (
    <li key={index}>
      <p><strong>Subject 1:</strong> {record.subject1}</p>
      <p><strong>Subject 2:</strong> {record.subject2}</p>
      <p><strong>Subject 3:</strong> {record.subject3}</p>
    </li>
  ))
) : (
  <li>No exam records available.</li>
)}

</ul>
        </div>
     </div>


      ) : (
        <p>No results yet...</p>
      )}
        </div>
        );

}
export default FirstStudent;
