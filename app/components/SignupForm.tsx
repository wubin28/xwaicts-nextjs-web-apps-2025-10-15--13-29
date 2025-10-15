'use client'

import { useState } from 'react'
import { translations } from '../types'

interface SignupFormProps {
  onSignup: (username: string, password: string) => void
  onClose: () => void
  onSwitchToLogin: () => void
  language: 'en' | 'zh'
  darkMode: boolean
}

export default function SignupForm({
  onSignup,
  onClose,
  onSwitchToLogin,
  language,
  darkMode
}: SignupFormProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const t = (key: keyof typeof translations) => translations[key][language]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!username.trim() || !password.trim() || !confirmPassword.trim()) {
      setError(language === 'en' ? 'Please fill in all fields' : '请填写所有字段')
      return
    }

    if (password !== confirmPassword) {
      setError(language === 'en' ? 'Passwords do not match' : '密码不匹配')
      return
    }

    if (password.length < 6) {
      setError(language === 'en' ? 'Password must be at least 6 characters' : '密码至少需要6个字符')
      return
    }

    setIsLoading(true)
    setError('')
    
    try {
      // 模拟注册过程
      await new Promise(resolve => setTimeout(resolve, 1000))
      onSignup(username, password)
      onClose()
    } catch (error) {
      console.error('Signup failed:', error)
      setError(language === 'en' ? 'Signup failed. Please try again.' : '注册失败，请重试。')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${darkMode ? 'dark' : ''} bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md mx-4`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {t('signUp')}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              ✕
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="signup-username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('username')}
              </label>
              <input
                type="text"
                id="signup-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('password')}
              </label>
              <input
                type="password"
                id="signup-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t('confirmPassword')}
              </label>
              <input
                type="password"
                id="confirm-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (language === 'en' ? 'Creating account...' : '创建账号中...') : t('signUp')}
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'en' ? 'Already have an account? ' : '已有账号？'}
              <button
                onClick={onSwitchToLogin}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {t('signIn')}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}