import { ApiResponse, LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '@/types/api';

// API基础配置
const BASE_URL = 'https://localhost:8080';

// 通用请求函数
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const config = { ...defaultOptions, ...options };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// 登录API
export async function login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
  return request<LoginResponse>('/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

// 注册API
export async function register(userData: RegisterRequest): Promise<ApiResponse<RegisterResponse>> {
  return request<RegisterResponse>('/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}
