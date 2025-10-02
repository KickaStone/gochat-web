// API响应基础类型
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// 用户信息类型
export interface User {
  uuid: string;
  nickname: string;
  telephone: string;
  avatar: string;
  email: string;
  gender: number;
  birthday: string;
  signature: string;
  created_at: string;
  is_admin: number;
  status: number;
}

// 登录请求类型
export interface LoginRequest {
  telephone: string;
  password: string;
}

// 登录响应类型
export interface LoginResponse {
  uuid: string;
  nickname: string;
  telephone: string;
  avatar: string;
  email: string;
  gender: number;
  birthday: string;
  signature: string;
  created_at: string;
  is_admin: number;
  status: number;
}

// 注册请求类型
export interface RegisterRequest {
  telephone: string;
  password: string;
  nickname: string;
  sms_code: string;
}

// 注册响应类型
export interface RegisterResponse {
  uuid: string;
  nickname: string;
  telephone: string;
  avatar: string;
  email: string;
  gender: number;
  birthday: string;
  signature: string;
  created_at: string;
  is_admin: number;
  status: number;
}
