export interface LoginCredentials {
  phrase: string[];
  imageBase64?: string;
  login: string;
  password: string;
}

export interface User {
  id: number;
  login: string;
  role: number;
  fio: string;
  active: boolean;
  lastLogin: string | null;
}

export interface UserResponse extends User {
  otherUsers: User[];
}

export interface LoginResponse {
  user: UserResponse;
  token: string;
  csrf_token: string;
}

export interface FieldsForEdit {
  id?: number;
  login?: string;
  fio?: string;
  role?: number;
  current_password?: string;
  new_password?: string;
  new_password_for_other?: string;
  password?: string;
  active?: boolean;
}
