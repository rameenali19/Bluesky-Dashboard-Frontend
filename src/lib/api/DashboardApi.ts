import { api } from "./axios";

class DashboardApi {

  apiClient = api;
  static instance: DashboardApi | null = null;

  // Singleton Design Pattern
  static getAPI() {
    if (!this.instance) {
      this.instance = new DashboardApi();
    }
    return this.instance;
  }

  // Get dashboard statistics
  async getDashboardStats() {
    const request = await this.apiClient.get("/api/stats/dashboard");
    return request.data;
  }

  // Get most liked posts
  async getMostLikedPosts() {
    const request = await this.apiClient.get("/api/stats/most-liked-posts");
    return request.data;
  }

  // Get most reposted posts
  async getMostRepostedPosts() {
    const request = await this.apiClient.get("/api/stats/most-reposted-posts");
    return request.data;
  }

  // Get activity per minute
  async getActivityPerMinute() {
    const request = await this.apiClient.get("/api/stats/activity-per-minute");
    return request.data;
  }

  // Get trending keywords
  async getKeywords() {
    const request = await this.apiClient.get("/api/stats/keywords");
    return request.data;
  }

  // Get trending hashtags
  async getHashtags() {
    const request = await this.apiClient.get("/api/stats/hashtags");
    return request.data;
  }

  // Get MongoDB document counts
  async getDocumentCount() {
    const request = await this.apiClient.get("/api/pipeline/document-count");
    return request.data;
  }

  // Get unsynced PostgreSQL rows
  async getUnsyncedRows() {
    const request = await this.apiClient.get("/api/pipeline/unsynced-count");
    return request.data;
  }

  // Get last Jetstream sequence
  async getLastSeq() {
    const request = await this.apiClient.get("/api/pipeline/last-seq");
    return request.data;
  }

}

export default DashboardApi;