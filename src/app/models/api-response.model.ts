export interface ApiResponse<T> {
  succeeded: boolean;
  message: string;
  errors: any;
  data: T;
}

export interface LoginResponse {
  userId: number;
  userName: string;
  username?: string; // Handle lowercase variation
  firstName?: string;
  lastName?: string;
  email: string;
  token: string;
  roles: string[];
}

export interface RegisterResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
}
