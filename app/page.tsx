'use client'

import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import { HistoryRecord } from './types'

export default function Home() {
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState<'en' | 'zh'>('en')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<{ username: string; avatar: string } | null>(null)
  const [history, setHistory] = useState<HistoryRecord[]>([])
  const [selectedRecord, setSelectedRecord] = useState<HistoryRecord | null>(null)

  // 从localStorage加载数据
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    const savedLanguage = localStorage.getItem('language') as 'en' | 'zh' || 'en'
    const savedUser = localStorage.getItem('user')
    const savedHistory = localStorage.getItem('history')

    setDarkMode(savedDarkMode)
    setLanguage(savedLanguage)
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsLoggedIn(true)
    }

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  // 保存设置到localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString())
    localStorage.setItem('language', language)
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    }
    localStorage.setItem('history', JSON.stringify(history))
  }, [darkMode, language, user, history])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en')
  }

  const handleLogin = (username: string, password: string) => {
    // 模拟登录逻辑
    const newUser = {
      username,
      avatar: `https://ui-avatars.com/api/?name=${username}&background=000&color=fff`
    }
    setUser(newUser)
    setIsLoggedIn(true)
  }

  const handleSignup = (username: string, password: string) => {
    // 模拟注册逻辑
    const newUser = {
      username,
      avatar: `https://ui-avatars.com/api/?name=${username}&background=000&color=fff`
    }
    setUser(newUser)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setUser(null)
    setIsLoggedIn(false)
    setHistory([])
    localStorage.removeItem('user')
    localStorage.removeItem('history')
  }

  const handleNewOptimization = () => {
    setSelectedRecord(null)
  }

  const addHistoryRecord = (record: HistoryRecord) => {
    const newHistory = [record, ...history]
    setHistory(newHistory)
  }

  const updateHistoryRecord = (id: string, updates: Partial<HistoryRecord>) => {
    setHistory(history.map(record => 
      record.id === id ? { ...record, ...updates } : record
    ))
  }

  const deleteHistoryRecord = (id: string) => {
    setHistory(history.filter(record => record.id !== id))
    if (selectedRecord?.id === id) {
      setSelectedRecord(null)
    }
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <div className="flex h-screen">
        <Sidebar
          isLoggedIn={isLoggedIn}
          user={user}
          history={history}
          selectedRecord={selectedRecord}
          onNewOptimization={handleNewOptimization}
          onRecordSelect={setSelectedRecord}
          onRecordUpdate={updateHistoryRecord}
          onRecordDelete={deleteHistoryRecord}
          onLogin={handleLogin}
          onSignup={handleSignup}
          onLogout={handleLogout}
          language={language}
          darkMode={darkMode}
        />
        
        <MainContent
          selectedRecord={selectedRecord}
          onAddHistory={addHistoryRecord}
          onNewOptimization={handleNewOptimization}
          language={language}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onToggleLanguage={toggleLanguage}
        />
      </div>
    </div>
  )
}