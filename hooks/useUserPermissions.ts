'use client';

import { useMemo } from 'react';
import { useAuth } from '@/hooks/usePermissions';
import { ManagedUser } from '@/types/user.types';
import { can, canManageTargetRole, isReadOnly } from '@/lib/userPermissions';

/**
 * Centralized User Management UI permission hook. Components call this instead
 * of inspecting role strings, so all gating logic lives in one place and stays
 * in sync with the backend policy.
 */
export function useUserPermissions() {
  const { userRole } = useAuth();

  return useMemo(() => {
    const manage = (target: ManagedUser) =>
      canManageTargetRole(userRole, target.role);

    return {
      role: userRole,
      readOnly: isReadOnly(userRole),
      canCreate: can(userRole, 'CREATE'),
      canAssignRole: can(userRole, 'ASSIGN_ROLE'),
      canAssignDepartment: can(userRole, 'ASSIGN_DEPARTMENT'),
      canAssignManager: can(userRole, 'ASSIGN_MANAGER'),
      // Per-target checks combine the permission with the role hierarchy.
      canEdit: (u: ManagedUser) => can(userRole, 'UPDATE') && manage(u),
      canDelete: (u: ManagedUser) => can(userRole, 'DELETE') && manage(u),
      canToggleStatus: (u: ManagedUser) =>
        can(userRole, u.isActive ? 'DEACTIVATE' : 'ACTIVATE') && manage(u),
      canResetPassword: (u: ManagedUser) =>
        can(userRole, 'RESET_PASSWORD') && manage(u),
      /** Any row-level action available for this user? Controls the actions menu. */
      hasRowActions: (u: ManagedUser) =>
        (can(userRole, 'UPDATE') ||
          can(userRole, 'DELETE') ||
          can(userRole, 'RESET_PASSWORD') ||
          can(userRole, 'ACTIVATE') ||
          can(userRole, 'DEACTIVATE')) &&
        manage(u),
    };
  }, [userRole]);
}

export type UserPermissionState = ReturnType<typeof useUserPermissions>;
