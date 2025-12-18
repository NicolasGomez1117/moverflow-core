import axios from 'axios';

/**
 * UTrucking API Client
 * This client handles all API requests for the UTrucking application
 */
class UTruckingApiClient {
  constructor(config = {}) {
    this.baseURL = config.baseURL || process.env.REACT_APP_API_URL || 'https://api.utrucking.com';
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
    });
    
    // Add request interceptor for auth
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('utrucking_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    
    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        // Handle 401 Unauthorized errors (token expired, etc.)
        if (error.response && error.response.status === 401) {
          // Clear token and redirect to login
          localStorage.removeItem('utrucking_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth methods
  async login(email, password) {
    try {
      const response = await this.client.post('/auth/login', { email, password });
      if (response.data.token) {
        localStorage.setItem('utrucking_token', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async logout() {
    try {
      const response = await this.client.post('/auth/logout');
      localStorage.removeItem('utrucking_token');
      return response.data;
    } catch (error) {
      localStorage.removeItem('utrucking_token');
      throw this._handleError(error);
    }
  }

  async getCurrentUser() {
    try {
      const response = await this.client.get('/auth/me');
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  // Teams methods
  async getTeams() {
    try {
      const response = await this.client.get('/teams');
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async getTeam(teamId) {
    try {
      const response = await this.client.get(`/teams/${teamId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async createTeam(teamData) {
    try {
      const response = await this.client.post('/teams', teamData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async updateTeam(teamId, teamData) {
    try {
      const response = await this.client.put(`/teams/${teamId}`, teamData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async deleteTeam(teamId) {
    try {
      const response = await this.client.delete(`/teams/${teamId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  // Tasks methods
  async getTasks(filters = {}) {
    try {
      const response = await this.client.get('/tasks', { params: filters });
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async getTask(taskId) {
    try {
      const response = await this.client.get(`/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async createTask(taskData) {
    try {
      const response = await this.client.post('/tasks', taskData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async updateTask(taskId, taskData) {
    try {
      const response = await this.client.put(`/tasks/${taskId}`, taskData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async updateTaskStatus(taskId, status) {
    try {
      const response = await this.client.patch(`/tasks/${taskId}/status`, { status });
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async deleteTask(taskId) {
    try {
      const response = await this.client.delete(`/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  // Warehouse methods
  async getWarehouseZones() {
    try {
      const response = await this.client.get('/warehouse/zones');
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async getWarehouseZone(zoneId) {
    try {
      const response = await this.client.get(`/warehouse/zones/${zoneId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async createWarehouseZone(zoneData) {
    try {
      const response = await this.client.post('/warehouse/zones', zoneData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async updateWarehouseZone(zoneId, zoneData) {
    try {
      const response = await this.client.put(`/warehouse/zones/${zoneId}`, zoneData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async deleteWarehouseZone(zoneId) {
    try {
      const response = await this.client.delete(`/warehouse/zones/${zoneId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  // Appliance methods
  async getAppliances(filters = {}) {
    try {
      const response = await this.client.get('/appliances', { params: filters });
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async getAppliance(applianceId) {
    try {
      const response = await this.client.get(`/appliances/${applianceId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async createAppliance(applianceData) {
    try {
      const response = await this.client.post('/appliances', applianceData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async updateAppliance(applianceId, applianceData) {
    try {
      const response = await this.client.put(`/appliances/${applianceId}`, applianceData);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async deleteAppliance(applianceId) {
    try {
      const response = await this.client.delete(`/appliances/${applianceId}`);
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  // Analytics methods
  async getTeamPerformance(teamId, timeRange = {}) {
    try {
      const response = await this.client.get(`/analytics/teams/${teamId}/performance`, { 
        params: timeRange 
      });
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async getWarehouseStats(filters = {}) {
    try {
      const response = await this.client.get('/analytics/warehouse', { 
        params: filters 
      });
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  async getDelayStats(filters = {}) {
    try {
      const response = await this.client.get('/analytics/delays', { 
        params: filters 
      });
      return response.data;
    } catch (error) {
      throw this._handleError(error);
    }
  }

  // Error handling
  _handleError(error) {
    if (error.response) {
      // Server responded with a non-2xx status
      return {
        status: error.response.status,
        message: error.response.data.message || 'An error occurred',
        data: error.response.data
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        status: 0,
        message: 'No response from server',
        data: null
      };
    } else {
      // Something else happened
      return {
        status: 0,
        message: error.message,
        data: null
      };
    }
  }
}

// Create and export a singleton instance
const apiClient = new UTruckingApiClient();
export default apiClient;
