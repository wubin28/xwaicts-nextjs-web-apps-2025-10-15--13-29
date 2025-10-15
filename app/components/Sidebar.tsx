'use client'

import { useState } from 'react'
import { HistoryRecord, User, translations } from '../types'
import LoginForm from './LoginForm'
import SignupForm from './SignupForm'
import UserProfile from './UserProfile'

interface SidebarProps {
  isLoggedIn: boolean
  user: User | null
  history: HistoryRecord[]
  selectedRecord: HistoryRecord | null
  onNewOptimization: () => void
  onRecordSelect: (record: HistoryRecord) => void
  onRecordUpdate: (id: string, updates: Partial<HistoryRecord>) => void
  onRecordDelete: (id: string) => void
  onLogin: (username: string, password: string) => void
  onSignup: (username: string, password: string) => void
  onLogout: () => void
  language: 'en' | 'zh'
  darkMode: boolean
}

export default function Sidebar({
  isLoggedIn,
  user,
  history,
  selectedRecord,
  onNewOptimization,
  onRecordSelect,
  onRecordUpdate,
  onRecordDelete,
  onLogin,
  onSignup,
  onLogout,
  language,
  darkMode
}: SidebarProps) {
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState('')

  const t = (key: keyof typeof translations) => translations[key][language]

  const handleEditStart = (record: HistoryRecord) => {
    setEditingRecordId(record.id)
    setEditingTitle(record.title)
  }

  const handleEditSave = () => {
    if (editingRecordId && editingTitle.trim()) {
      onRecordUpdate(editingRecordId, { title: editingTitle.trim() })
    }
    setEditingRecordId(null)
    setEditingTitle('')
  }

  const handleEditCancel = () => {
    setEditingRecordId(null)
    setEditingTitle('')
  }

  const handleDelete = (record: HistoryRecord) => {
    if (window.confirm(`${t('deleteConfirm')}\n"${record.title}"`)) {
      onRecordDelete(record.id)
    }
  }

  const getGroupedHistory = () => {
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000
    const twoDays = 2 * oneDay

    const today: HistoryRecord[] = []
    const yesterday: HistoryRecord[] = []
    const earlier: HistoryRecord[] = []

    history.forEach(record => {
      const diff = now - record.timestamp
      if (diff < oneDay) {
        today.push(record)
      } else if (diff < twoDays) {
        yesterday.push(record)
      } else {
        earlier.push(record)
      }
    })

    return { today, yesterday, earlier }
  }

  const { today, yesterday, earlier } = getGroupedHistory()

  const renderHistoryGroup = (records: HistoryRecord[], groupName: string) => {
    if (records.length === 0) return null

    return (
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
          {groupName}
        </h3>
        <div className="space-y-1">
          {records.map(record => (
            <div
              key={record.id}
              className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 ${
                selectedRecord?.id === record.id
                  ? 'bg-gray-200 dark:bg-gray-600'
                  : ''
              }`}
              onClick={() => onRecordSelect(record)}
            >
              <div className="flex-1 min-w-0">
                {editingRecordId === record.id ? (
                  <input
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onBlur={handleEditSave}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleEditSave()
                      if (e.key === 'Escape') handleEditCancel()
                    }}
                    className="w-full text-sm bg-transparent border-b border-gray-300 dark:border-gray-600 focus:outline-none focus:border-blue-500"
                    autoFocus
                  />
                ) : (
                  <>
                    <div 
                      className="text-sm font-medium truncate"
                      title={record.title.length > 30 ? record.title.substring(0, 30) : record.title}
                    >
                      {record.title.length > 16 ? record.title.substring(0, 16) + '...' : record.title}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(record.timestamp).toLocaleTimeString(language === 'zh' ? 'zh-CN' : 'en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </>
                )}
              </div>
              
              {editingRecordId !== record.id && (
                <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleEditStart(record)
                    }}
                    className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(record)
                    }}
                    className="p-1 text-red-500 hover:text-red-700"
                  >
                    🗑️
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* 顶部应用名称 */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          {t('appName')}
        </h1>
      </div>

      {/* 新优化按钮 */}
      <div className="p-4">
        <button
          onClick={onNewOptimization}
          className="w-full bg-black text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          {t('newOptimization')}
        </button>
      </div>

      {/* 历史记录区域 */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
        {history.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">
            {t('noHistory')}
          </div>
        ) : (
          <>
            {renderHistoryGroup(today, t('today'))}
            {renderHistoryGroup(yesterday, t('yesterday'))}
            {renderHistoryGroup(earlier, t('earlier'))}
          </>
        )}
      </div>

      {/* 底部用户区域 */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        {isLoggedIn && user ? (
          <UserProfile
            user={user}
            showUserMenu={showUserMenu}
            onToggleUserMenu={() => setShowUserMenu(!showUserMenu)}
            onLogout={onLogout}
            language={language}
            darkMode={darkMode}
          />
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={() => setShowLogin(true)}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              {t('signIn')}
            </button>
            <button
              onClick={() => setShowSignup(true)}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              {t('signUp')}
            </button>
          </div>
        )}
      </div>

      {/* 登录弹窗 */}
      {showLogin && (
        <LoginForm
          onLogin={onLogin}
          onClose={() => setShowLogin(false)}
          onSwitchToSignup={() => {
            setShowLogin(false)
            setShowSignup(true)
          }}
          language={language}
          darkMode={darkMode}
        />
      )}

      {/* 注册弹窗 */}
      {showSignup && (
        <SignupForm
          onSignup={onSignup}
          onClose={() => setShowSignup(false)}
          onSwitchToLogin={() => {
            setShowSignup(false)
            setShowLogin(true)
          }}
          language={language}
          darkMode={darkMode}
        />
      )}
    </div>
  )
}