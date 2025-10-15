'use client'

import { useState } from 'react'
import { User, translations } from '../types'
import SettingsForm from './SettingsForm'

interface UserProfileProps {
  user: User
  showUserMenu: boolean
  onToggleUserMenu: () => void
  onLogout: () => void
  language: 'en' | 'zh'
  darkMode: boolean
}

export default function UserProfile({
  user,
  showUserMenu,
  onToggleUserMenu,
  onLogout,
  language,
  darkMode
}: UserProfileProps) {
  const [showSettings, setShowSettings] = useState(false)

  const t = (key: keyof typeof translations) => translations[key][language]

  const handleSettingsClick = () => {
    setShowSettings(true)
    onToggleUserMenu()
  }

  const handleLogoutClick = () => {
    onLogout()
    onToggleUserMenu()
  }

  return (
    <>
      <div className="relative">
        <button
          onClick={onToggleUserMenu}
          className="flex items-center space-x-3 w-full p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <img
            src={user.avatar}
            alt={user.username}
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
            {user.username}
          </span>
        </button>

        {showUserMenu && (
          <div className="absolute bottom-full left-0 mb-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
            <div className="p-3 border-b border-gray-200 dark:border-gray-700">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {user.username}
              </p>
            </div>
            <div className="p-1">
              <button
                onClick={handleSettingsClick}
                className="flex items-center w-full px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
              >
                ⚙️ {t('settings')}
              </button>
              <button
                onClick={handleLogoutClick}
                className="flex items-center w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 rounded-md transition-colors"
              >
                🚪 {t('logOut')}
              </button>
            </div>
          </div>
        )}
      </div>

      {showSettings && (
        <SettingsForm
          user={user}
          onClose={() => setShowSettings(false)}
          language={language}
          darkMode={darkMode}
        />
      )}
    </>
  )
}