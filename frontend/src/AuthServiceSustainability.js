import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/sustainability";

class AuthServiceSustainability {

   async getScore(productCode, params) {
      try  {
         const reponse = await axios.get(`${API_BASE_URL}/${productCode}`, {
         params,
         headers: { 'Content-Type': 'application/json' }
      });
      return response.data;
     } catch (error) {
       console.error("Error fetching sustainability score:", error.message);
       throw error;
     } 
   }
}

export default new AuthServiceSustainability();