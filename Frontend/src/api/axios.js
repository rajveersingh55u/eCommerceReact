// import axios from 'axios';

// const api = axios.create({
//     baseURL: 'http://localhost:5000/api', // Change this to your backend URL
//     headers: {
//         'Content-Type': 'application/json',
//     },
// });

// export default api;

import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export default api;