// ─── Auth DTOs ────────────────────────────────────────────────────────────────

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshRequest {
  refreshToken: string;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginResponse {
  user: UserDto;
  tokens: TokenPair;
}

export interface RegisterResponse {
  user: UserDto;
  tokens: TokenPair;
}

// ─── User DTOs ────────────────────────────────────────────────────────────────

export interface UserDto {
  id: string;
  userNumber: number;
  email: string;
  firstName: string;
  lastName: string;
  isEmailVerified: boolean;
  isActive: boolean;
  failedLoginAttempts: number;
  lockedAt: string | null;
  lockReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLogDto {
  id: string;
  userId: string | null;
  userNumber: number | null;
  userEmail: string | null;
  userName: string | null;
  action: string;
  resource: string | null;
  resourceId: string | null;
  metadata: Record<string, unknown> | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}

export interface AuditLogsResponse {
  data: AuditLogDto[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  isActive?: boolean;
  isEmailVerified?: boolean;
}

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  isActive?: boolean;
  isEmailVerified?: boolean;
  roleId?: string;
}

export interface UserWithRolesDto extends UserDto {
  roles: RoleDto[];
  permissions: string[];
}

// ─── Org DTOs ────────────────────────────────────────────────────────────────

export interface OrganizationDto {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Role / Permission DTOs ───────────────────────────────────────────────────

export interface RoleDto {
  id: string;
  name: string;
  description?: string;
  permissions: string[];
}

export interface PermissionDto {
  id: string;
  name: string;
  description?: string;
}

// ─── Task DTOs ────────────────────────────────────────────────────────────────

import { TaskStatus, TaskPriority, TaskType } from './enums';

export interface TaskAssigneeDto {
  userId: string;
  assignedAt: string;
}

export interface TaskCommentDto {
  id: string;
  taskId: string;
  message: string;
  createdBy: string;
  createdAt: string;
  editedAt: string | null;
  mentions: string[];
}

export interface TaskAttachmentDto {
  id: string;
  taskId: string;
  fileUrl: string;
  fileName: string;
  fileType: string | null;
  fileSize: number | null;
  uploadedBy: string;
  uploadedAt: string;
}

export interface TaskTransitionDto {
  id: string;
  taskId: string;
  fromStatus: TaskStatus;
  toStatus: TaskStatus;
  note: string | null;
  changedBy: string;
  changedAt: string;
}

export interface TaskActivityLogDto {
  id: string;
  taskId: string;
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
  changedBy: string;
  changedAt: string;
}

export interface TaskDto {
  id: string;
  organizationId: string;
  teamId: string | null;
  title: string;
  description: string | null;
  type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  labels: string[];
  dueDate: string | null;
  startDate: string | null;
  creatorId: string;
  approverId: string | null;
  assignerId: string | null;
  checkerId: string | null;
  parentTaskId: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  assignees?: TaskAssigneeDto[];
  comments?: TaskCommentDto[];
  attachments?: TaskAttachmentDto[];
  transitions?: TaskTransitionDto[];
  activityLogs?: TaskActivityLogDto[];
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  type: TaskType;
  priority?: TaskPriority;
  organizationId: string;
  teamId?: string;
  labels?: string[];
  dueDate?: string;
  startDate?: string;
  approverId?: string;
  assignerId?: string;
  checkerId?: string;
  parentTaskId?: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  labels?: string[];
  dueDate?: string;
  startDate?: string;
  approverId?: string;
  assignerId?: string;
  checkerId?: string;
  teamId?: string;
}

// ─── API Response Wrappers ────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
