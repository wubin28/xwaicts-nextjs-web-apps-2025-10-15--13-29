'use client'

import { useState, useRef } from 'react'
import { HistoryRecord, translations } from '../types'

interface MainContentProps {
  selectedRecord: HistoryRecord | null
  onAddHistory: (record: HistoryRecord) => void
  onNewOptimization: () => void
  language: 'en' | 'zh'
  darkMode: boolean
  onToggleDarkMode: () => void
  onToggleLanguage: () => void
}

export default function MainContent({
  selectedRecord,
  onAddHistory,
  onNewOptimization,
  language,
  darkMode,
  onToggleDarkMode,
  onToggleLanguage
}: MainContentProps) {
  const [originalPrompt, setOriginalPrompt] = useState('')
  const [optimizedPrompt, setOptimizedPrompt] = useState('')
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle')
  const [isStreaming, setIsStreaming] = useState(false)
  const streamingRef = useRef<NodeJS.Timeout | null>(null)

  const t = (key: keyof typeof translations) => translations[key][language]

  // 基础提示词优化模式
  const basicOptimizePrompt = (prompt: string): string => {
    return `${t('youAreExpert')}${prompt}。${t('provideLinks')}${t('beHonest')}`
  }

  // 智能提示词优化模式
  const smartOptimizePrompt = async (prompt: string): Promise<string> => {
    const optimizationPrompt = `${t('optimizationSteps')}\n\n${t('usersOriginalPrompt')}${prompt}`
    
    try {
      // 模拟调用DeepSeek API
      const response = await fetch('/api/optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: optimizationPrompt }),
      })

      if (!response.ok) {
        throw new Error('API request failed')
      }

      const data = await response.json()
      return data.optimizedPrompt || basicOptimizePrompt(prompt)
    } catch (error) {
      console.error('Smart optimization failed, using basic mode:', error)
      return basicOptimizePrompt(prompt)
    }
  }

  const handleOptimize = async () => {
    if (!originalPrompt.trim()) return

    setIsOptimizing(true)
    setIsStreaming(true)
    setOptimizedPrompt('')

    try {
      // 首先尝试智能优化模式
      const smartResult = await smartOptimizePrompt(originalPrompt)
      
      // 模拟流式响应效果
      let displayedText = ''
      const words = smartResult.split('')
      
      if (streamingRef.current) {
        clearInterval(streamingRef.current)
      }

      streamingRef.current = setInterval(() => {
        if (words.length > 0) {
          displayedText += words.shift()
          setOptimizedPrompt(displayedText)
        } else {
          if (streamingRef.current) {
            clearInterval(streamingRef.current)
            streamingRef.current = null
          }
          setIsStreaming(false)
          
          // 保存到历史记录
          const record: HistoryRecord = {
            id: Date.now().toString(),
            title: originalPrompt.length > 30 
              ? originalPrompt.substring(0, 30) + '...' 
              : originalPrompt,
            originalPrompt,
            optimizedPrompt: smartResult,
            timestamp: Date.now(),
            isSmartMode: true
          }
          onAddHistory(record)
        }
      }, 30)

    } catch (error) {
      console.error('Optimization failed:', error)
      // 如果智能模式失败，使用基础模式
      const basicResult = basicOptimizePrompt(originalPrompt)
      setOptimizedPrompt(basicResult)
      setIsStreaming(false)
      
      // 保存到历史记录
      const record: HistoryRecord = {
        id: Date.now().toString(),
        title: originalPrompt.length > 30 
          ? originalPrompt.substring(0, 30) + '...' 
          : originalPrompt,
        originalPrompt,
        optimizedPrompt: basicResult,
        timestamp: Date.now(),
        isSmartMode: false
      }
      onAddHistory(record)
    } finally {
      setIsOptimizing(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(optimizedPrompt)
      setCopyStatus('copied')
      setTimeout(() => setCopyStatus('idle'), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const handleNewOptimization = () => {
    setOriginalPrompt('')
    setOptimizedPrompt('')
    setIsOptimizing(false)
    setIsStreaming(false)
    if (streamingRef.current) {
      clearInterval(streamingRef.current)
      streamingRef.current = null
    }
    onNewOptimization()
  }

  // 如果选择了历史记录，显示记录内容
  if (selectedRecord) {
    return (
      <div className="flex-1 flex flex-col">
        {/* 顶部栏 */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t('aiPromptOptimizer')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              {t('startFromLine')}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onToggleLanguage}
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title={language === 'en' ? 'Switch to Chinese' : '切换到英文'}
            >
              {language === 'en' ? '中' : 'EN'}
            </button>
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title={darkMode ? 'Switch to light mode' : '切换到暗色模式'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {/* 主要内容 */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* 原始提示词区域 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {t('yourPrompt')}
                <span className="text-red-500 ml-1">*</span>
              </h2>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[100px] border border-gray-200 dark:border-gray-600">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {selectedRecord.originalPrompt}
                </p>
              </div>
            </div>

            {/* 优化后的提示词区域 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {t('optimizedPrompt')}
                </h2>
                <button
                  onClick={handleCopy}
                  disabled={!selectedRecord.optimizedPrompt}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {copyStatus === 'copied' ? t('copied') : t('copy')}
                </button>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[200px] border border-gray-200 dark:border-gray-600">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {selectedRecord.optimizedPrompt}
                </p>
              </div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {selectedRecord.isSmartMode 
                  ? (language === 'en' ? 'Optimized using smart mode' : '使用智能模式优化')
                  : (language === 'en' ? 'Optimized using basic mode' : '使用基础模式优化')
                }
              </div>
            </div>

            {/* 新优化按钮 */}
            <div className="text-center">
              <button
                onClick={handleNewOptimization}
                className="bg-black text-white py-3 px-8 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                {t('newOptimization')}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 正常的新优化界面
  return (
    <div className="flex-1 flex flex-col">
      {/* 顶部栏 */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('aiPromptOptimizer')}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            {t('startFromLine')}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={onToggleLanguage}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title={language === 'en' ? 'Switch to Chinese' : '切换到英文'}
          >
            {language === 'en' ? '中' : 'EN'}
          </button>
          <button
            onClick={onToggleDarkMode}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title={darkMode ? 'Switch to light mode' : '切换到暗色模式'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* 原始提示词输入区域 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t('yourPrompt')}
              <span className="text-red-500 ml-1">*</span>
            </h2>
            <textarea
              value={originalPrompt}
              onChange={(e) => setOriginalPrompt(e.target.value)}
              placeholder={t('promptPlaceholder')}
              className="w-full h-32 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white resize-none"
            />
            <button
              onClick={handleOptimize}
              disabled={!originalPrompt.trim() || isOptimizing}
              className="mt-4 w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isOptimizing ? (language === 'en' ? 'Optimizing...' : '优化中...') : t('optimizePrompt')}
            </button>
          </div>

          {/* 优化后的提示词区域 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t('optimizedPrompt')}
              </h2>
              <button
                onClick={handleCopy}
                disabled={!optimizedPrompt || isStreaming}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {copyStatus === 'copied' ? t('copied') : t('copy')}
              </button>
            </div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[200px] border border-gray-200 dark:border-gray-600">
              {optimizedPrompt ? (
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {optimizedPrompt}
                  {isStreaming && (
                    <span className="inline-block w-2 h-4 bg-blue-500 ml-1 animate-pulse"></span>
                  )}
                </p>
              ) : (
                <p className="text-gray-500 dark:text-gray-400 italic">
                  {t('optimizedPromptPlaceholder')}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}