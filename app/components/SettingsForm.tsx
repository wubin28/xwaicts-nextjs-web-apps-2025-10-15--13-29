'use client'

import { useState } from 'react'
import { User, translations } from '../types'

interface SettingsFormProps {
  user: User
  onClose: () => void
  language: 'en' | 'zh'
  darkMode: boolean
}

export default function SettingsForm({
  user,
  onClose,
  language,
  darkMode
}: SettingsFormProps) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')

  const t = (key: keyof typeof translations) => translations[key][language]

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPassword.trim() || !confirmNewPassword.trim()) {
      setMessage(language === 'en' ? 'Please fill in both password fields' : '请填写两个密码字段')
      return
    }

    if (newPassword !== confirmNewPassword) {
      setMessage(language === 'en' ? 'Passwords do not match' : '密码不匹配')
      return
    }

    if (newPassword.length < 6) {
      setMessage(language === 'en' ? 'Password must be at least 6 characters' : '密码至少需要6个字符')
      return
    }

    setIsLoading(true)
    setMessage('')
    
    try {
      // 模拟密码修改过程
      await new Promise(resolve => setTimeout(resolve, 1000))
      setMessage(language === 'en' ? 'Password changed successfully!' : '密码修改成功！')
      setNewPassword('')
      setConfirmNewPassword('')
    } catch (error) {
      console.error('Password change failed:', error)
      setMessage(language === 'en' ? 'Password change failed. Please try again.' : '密码修改失败，请重试。')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChangeAvatar = () => {
    // 模拟头像修改过程
    setMessage(language === 'en' ? 'Avatar change feature coming soon!' : '头像修改功能即将推出！')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${darkMode ? 'dark' : ''} bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md mx-4`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {t('settings')}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              ✕
            </button>
          </div>

          {message && (
            <div className={`mb-4 p-3 rounded-lg text-sm ${
              message.includes('成功') || message.includes('successfully')
                ? 'bg-green-100 border border-green-400 text-green-700'
                : 'bg-blue-100 border border-blue-400 text-blue-700'
            }`}>
              {message}
            </div>
          )}

          {/* 头像设置 */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              {t('changeAvatar')}
            </h3>
            <div className="flex items-center space-x-4">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-16 h-16 rounded-full"
              />
              <button
                onClick={handleChangeAvatar}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {t('changeAvatar')}
              </button>
            </div>
          </div>

          {/* 密码修改 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              {t('changePassword')}
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('newPassword')}
                </label>
                <input
                  type="password"
                  id="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="confirm-new-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('confirmNewPassword')}
                </label>
                <input
                  type="password"
                  id="confirm-new-password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (language === 'en' ? 'Saving...' : '保存中...') : t('save')}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  {t('cancel')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}