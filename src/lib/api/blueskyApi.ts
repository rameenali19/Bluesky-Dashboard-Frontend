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

}

export default BlueskyApi;