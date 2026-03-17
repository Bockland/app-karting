import axios from 'axios';
import { ErrorHandler } from './ErrorHandler';

export class ApiClient {
  constructor(baseURL = import.meta.env.VITE_API_URL) {
    this.client = axios.create({ baseURL });
    this.client.interceptors.response.use(
      (res) => res.data,
      (err) => { throw ErrorHandler.handle(err); }
    );
  }

  setToken(token) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  get(url, config) { return this.client.get(url, config); }
  post(url, data, config) { return this.client.post(url, data, config); }
  put(url, data, config) { return this.client.put(url, data, config); }
  delete(url, config) { return this.client.delete(url, config); }
}
