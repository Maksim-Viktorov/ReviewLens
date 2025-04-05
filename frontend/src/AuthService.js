import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/review";

class AuthService {

    async getProductInfo(productId, productCode, params) {
        try {
            const response = await axios.get(`${API_BASE_URL}/${productId}/${productCode}`, {
                params: params,
                headers: { 'Content-Type': 'application/json' }
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching product info:", error.message);
            throw error;
        }
    }

    async getProductInfoTest(productId) {
        try {
            const response = await axios.get(`${API_BASE_URL}/test/${productId}`, { 
                headers: { 'Content-Type': 'application/json' } 
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching test product info:", error.message);
            throw error;
        }
    }
}

export default new AuthService();