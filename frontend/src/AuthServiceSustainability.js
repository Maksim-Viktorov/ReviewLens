import axios from 'axios';

const API_BASE_URL = "http://localhost:8000/api/sustainability";

class AuthServiceSustainability {

   getScore(productCode, params) {
      return axios.get(`${API_BASE_URL}/${productCode}`, {
         params: params,
         headers: { 'Content-Type': 'application/json' }
      });
   }

}

export default new AuthServiceSustainability();