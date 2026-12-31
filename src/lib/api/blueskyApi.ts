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
}

export default BlueskyApi;