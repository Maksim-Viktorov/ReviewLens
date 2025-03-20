import axios from 'axios';

const API_BASE_URL = "http://localhost:8000/api/review";

class AuthService {

    getProductInfo(productId, params){
        return axios.get(`${API_BASE_URL}/${productId}`, {
            params: params,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    getProductInfoTest(productId){
        return axios.get(`${API_BASE_URL}/test/${productId}}`, { 
            headers: { 'Content-Type': 'application/json' } 
        });
    }
    
    
}

export default new AuthService();