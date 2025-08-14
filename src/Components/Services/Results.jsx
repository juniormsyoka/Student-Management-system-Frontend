  import axios from "axios";
  export  const getStudentsRankingInformation = async () => {
  const token = sessionStorage.getItem("authToken");
  
  if (!token) {
    toast.error("Please log in first");
    navigate("/login");
    return;
  }

  try {
    const response = await axios.get(
      "https://localhost:44324/api/Ranking/Rankinformation", // No ID parameter needed
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    
    if (response.data) {
      console.log("Student data:", response.data);
      return response.data;
    }
  } catch (error) {
    console.error("Error fetching ranking information:", error);
    toast.error("Failed to fetch your data");
    throw error;
  }
};
