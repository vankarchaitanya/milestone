import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'https://api.freeprojectapi.com/api/GoalTracker', 
  headers: {
    'Content-Type': 'application/json',
  },
});