import { api } from "./axios";

class BlueskyApi {
  public apiClient;
  public static instance: BlueskyApi | null = null;

  constructor() {
    this.apiClient = api;
  }

  static getApi() {
    if (!this.instance) {
      this.instance = new BlueskyApi();
    }
    return this.instance;
  }


  //Getting dashboard stats
  async getDashboardStats() {
    const request = await this.apiClient.get("/api/stats/dashboard");
    return request.data;
  }

  //Getting activity per minute
  async getActivityPerMinute(range: string) {
    const request = await this.apiClient.get('api/stats/activity-per-minute', {
      params: { range }
    })
    return request.data;
  }

  //Getting document's count from mongodb
  async getDocumentCount() {
    const request = await this.apiClient.get("/api/pipeline/document-count");
    return request.data;
  }

  async getUnsyncedRows() {
    const request = await this.apiClient.get("/api/pipeline/unsynced-count");
    return request.data;
  }

  async getPostgresRowsCount() {
    const request = await this.apiClient.get("/api/pipeline/rows-count");
    return request.data;
  }
}

export default BlueskyApi;