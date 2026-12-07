/**
 * ==========================
 * 📌 Token Manager
 * ==========================
 *
 * Centralized token management for micro-frontend architecture
 *
 * NOTE: localStorage không work cross-origin (localhost:3020 vs localhost:3021)
 * Nên chỉ dùng in-memory storage và postMessage để sync giữa host và iframes
 */

class TokenManager {
  private adminToken: string | null = null;
  private userToken: string | null = null;
  private listeners: Set<() => void> = new Set();

  /**
   * Set admin token
   * Chỉ lưu trong memory, không dùng localStorage
   */
  setAuthToken(token: string | null) {
    this.adminToken = token;
    this.notifyListeners();
  }

  /**
   * Get admin token
   */
  getAuthToken(): string | null {
    return this.adminToken;
  }

  /**
   * Check if admin is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.adminToken;
  }

  /**
   * Subscribe to token changes
   */
  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Notify all listeners about token changes
   */
  private notifyListeners() {
    this.listeners.forEach((listener) => listener());
  }

  /**
   * Clear all tokens
   */
  clearAll() {
    this.adminToken = null;
    this.userToken = null;
    this.notifyListeners();
  }
}

// Singleton instance
export const tokenManager = new TokenManager();
