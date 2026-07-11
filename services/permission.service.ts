import axiosInstance from '@/lib/axios';

export interface PermissionCatalogEntry {
  key: string;
  action: string;
  label: string;
  /** Departments this permission is restricted to; empty = every department. */
  restrictedDepartments: string[];
  /** Role slugs this permission is restricted to; empty = any role. */
  restrictedRoles: string[];
}

export interface PermissionCatalogModule {
  module: string;
  label: string;
  /** Set only when every action in the module shares the same restriction. */
  restrictedDepartments: string[];
  /** Set only when every action in the module shares the same restriction. */
  restrictedRoles: string[];
  permissions: PermissionCatalogEntry[];
}

export interface PermissionCatalog {
  modules: PermissionCatalogModule[];
}

export const permissionApi = {
  async getCatalog(): Promise<PermissionCatalog> {
    const res = await axiosInstance.get<PermissionCatalog>('/permissions');
    return res.data;
  },
};
