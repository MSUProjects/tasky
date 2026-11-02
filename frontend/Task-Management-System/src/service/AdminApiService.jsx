import axios from "axios";
import { getBasicAuth } from "./AuthApiService";

const API_BASE_URL = "http://localhost:8080/api/admin/users";
const authHeaders = () => ({ headers: { Authorization: getBasicAuth() } });

export const retrieveUsers = () => axios.get(API_BASE_URL, authHeaders());
export const deleteUser = (userId) => axios.delete(`${API_BASE_URL}/${userId}`, authHeaders());
