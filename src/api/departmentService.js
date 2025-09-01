/**
 * Department Service for IAA Feedback System
 */

import apiService from './apiService';
import { API_BASE_URL, DEFAULT_HEADERS } from './config';

class DepartmentService {
  /**
   * Get all departments (no auth required)
   * @returns {Promise<Object>} Departments list
   */
  async getDepartments() {
    try {
      const response = await fetch(`${API_BASE_URL}/departments`, {
        method: 'GET',
        headers: DEFAULT_HEADERS
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || data.message || 'Failed to fetch departments');
      }

      return {
        success: true,
        departments: data.departments || []
      };
    } catch (error) {
      console.error('Error fetching departments:', error);
      return {
        success: false,
        message: error.message || 'Failed to fetch departments',
        departments: []
      };
    }
  }

  /**
   * Get department by ID (auth required)
   * @param {number} id - Department ID
   * @returns {Promise<Object>} Department data
   */
  async getDepartmentById(id) {
    return apiService.get(`/departments/${id}`);
  }

  /**
   * Create department (admin only)
   * @param {Object} departmentData - Department data
   * @returns {Promise<Object>} Created department
   */
  async createDepartment(departmentData) {
    return apiService.post('/departments', departmentData);
  }

  /**
   * Update department (admin only)
   * @param {number} id - Department ID
   * @param {Object} departmentData - Department data
   * @returns {Promise<Object>} Updated department
   */
  async updateDepartment(id, departmentData) {
    return apiService.put(`/departments/${id}`, departmentData);
  }

  /**
   * Delete department (admin only)
   * @param {number} id - Department ID
   * @returns {Promise<Object>} Deletion response
   */
  async deleteDepartment(id) {
    return apiService.delete(`/departments/${id}`);
  }
}

// Create and export singleton instance
const departmentService = new DepartmentService();
export default departmentService;
