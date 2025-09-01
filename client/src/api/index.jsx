import axios from 'axios'

const serverURL = 'http://localhost:3000';

const TravelApi = {
    getTrip: () => axios.get(`/${serverURL}/api/trip`)
    


    
}

export default TravelApi;