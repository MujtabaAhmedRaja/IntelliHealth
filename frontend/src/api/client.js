const BASE_URL = 'http://localhost:8000/api/v1';

export const apiClient = {
  async getSystemStatus() {
    try {
      const response = await fetch(`${BASE_URL}/system/status`);
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch system status:', error);
      return null;
    }
  },

  async submitDemoRequest(data) {
    try {
      const response = await fetch(`${BASE_URL}/demo/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to submit demo request:', error);
      throw error;
    }
  },

  async uploadScan(file) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch(`${BASE_URL}/diagnose/upload`, {
        method: 'POST',
        body: formData,
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to upload scan:', error);
      throw error;
    }
  }
};
