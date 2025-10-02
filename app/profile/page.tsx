'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User } from '@/types/api';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 从localStorage获取用户信息
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
        // 如果解析失败，清除无效数据
        localStorage.removeItem('user');
        router.push('/login');
      }
    } else {
      // 如果没有用户信息，跳转到登录页面
      router.push('/login');
    }
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // 会重定向到登录页面
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-indigo-600 rounded-full flex items-center justify-center">
                  <svg
                    className="h-5 w-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
              </div>
              <div className="ml-3">
                <h1 className="text-2xl font-bold text-gray-900">GoChat</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-gray-500 hover:text-gray-700"
              >
                首页
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700"
              >
                退出登录
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
                  个人信息
                </h3>
                
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Avatar */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      头像
                    </label>
                    <div className="flex items-center">
                      <img
                        className="h-20 w-20 rounded-full object-cover"
                        src={user.avatar || '/default-avatar.png'}
                        alt="用户头像"
                        onError={(e) => {
                          e.currentTarget.src = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png';
                        }}
                      />
                    </div>
                  </div>

                  {/* UUID */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      用户ID
                    </label>
                    <div className="mt-1 text-sm text-gray-900 font-mono">
                      {user.uuid}
                    </div>
                  </div>

                  {/* Nickname */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      昵称
                    </label>
                    <div className="mt-1 text-sm text-gray-900">
                      {user.nickname}
                    </div>
                  </div>

                  {/* Telephone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      手机号
                    </label>
                    <div className="mt-1 text-sm text-gray-900">
                      {user.telephone}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      邮箱
                    </label>
                    <div className="mt-1 text-sm text-gray-900">
                      {user.email || '未设置'}
                    </div>
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      性别
                    </label>
                    <div className="mt-1 text-sm text-gray-900">
                      {user.gender === 0 ? '男' : user.gender === 1 ? '女' : '未设置'}
                    </div>
                  </div>

                  {/* Birthday */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      生日
                    </label>
                    <div className="mt-1 text-sm text-gray-900">
                      {user.birthday || '未设置'}
                    </div>
                  </div>

                  {/* Signature */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">
                      个性签名
                    </label>
                    <div className="mt-1 text-sm text-gray-900">
                      {user.signature || '这个人很懒，什么都没有留下...'}
                    </div>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      账户状态
                    </label>
                    <div className="mt-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.status === 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status === 0 ? '正常' : '禁用'}
                      </span>
                    </div>
                  </div>

                  {/* Admin Status */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      管理员权限
                    </label>
                    <div className="mt-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        user.is_admin === 1 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.is_admin === 1 ? '管理员' : '普通用户'}
                      </span>
                    </div>
                  </div>

                  {/* Created At */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">
                      注册时间
                    </label>
                    <div className="mt-1 text-sm text-gray-900">
                      {user.created_at || '未知'}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex justify-end space-x-3">
                  <button
                    type="button"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
                  >
                    编辑资料
                  </button>
                  <button
                    type="button"
                    className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
                  >
                    修改密码
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
