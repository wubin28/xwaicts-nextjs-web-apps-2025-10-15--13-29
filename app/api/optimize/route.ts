import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // 模拟DeepSeek API的响应
    // 在实际应用中，这里应该调用真实的DeepSeek API
    const optimizedPrompt = await simulateDeepSeekOptimization(prompt)

    return NextResponse.json({
      optimizedPrompt,
      success: true
    })
  } catch (error) {
    console.error('Optimization API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// 模拟DeepSeek API的智能优化功能
async function simulateDeepSeekOptimization(prompt: string): Promise<string> {
  // 模拟API调用延迟
  await new Promise(resolve => setTimeout(resolve, 1000))

  // 解析用户输入的原始提示词
  const originalPromptMatch = prompt.match(/用户的原始提示词是：([\s\S]*)/)
  const originalPrompt = originalPromptMatch ? originalPromptMatch[1].trim() : ''

  if (!originalPrompt) {
    return 'You are an expert. ' + prompt + '. Please provide webpage links for key points for verification. If you encounter uncertain information, please be honest and do not fabricate.'
  }

  // 智能优化逻辑
  let optimized = ''

  // 1. 确定专业领域
  const domain = determineDomain(originalPrompt)
  if (domain) {
    optimized += `You are an expert in ${domain}. `
  } else {
    optimized += 'You are an expert. '
  }

  // 2. 添加原始提示词
  optimized += originalPrompt

  // 3. 检查是否需要添加链接要求
  if (!containsLinkRequirement(originalPrompt)) {
    optimized += '. Please provide webpage links for key points for verification.'
  }

  // 4. 检查是否需要添加诚实性要求
  if (!containsHonestyRequirement(originalPrompt)) {
    optimized += ' If you encounter uncertain information, please be honest and do not fabricate.'
  }

  return optimized
}

// 辅助函数：确定专业领域
function determineDomain(prompt: string): string {
  const promptLower = prompt.toLowerCase()
  
  if (promptLower.includes('ai') || promptLower.includes('artificial intelligence') || 
      promptLower.includes('machine learning') || promptLower.includes('prompt')) {
    return 'artificial intelligence'
  }
  
  if (promptLower.includes('programming') || promptLower.includes('code') || 
      promptLower.includes('software') || promptLower.includes('developer')) {
    return 'software development'
  }
  
  if (promptLower.includes('medical') || promptLower.includes('health') || 
      promptLower.includes('doctor') || promptLower.includes('patient')) {
    return 'healthcare'
  }
  
  if (promptLower.includes('legal') || promptLower.includes('law') || 
      promptLower.includes('lawyer') || promptLower.includes('court')) {
    return 'legal'
  }
  
  if (promptLower.includes('financial') || promptLower.includes('finance') || 
      promptLower.includes('investment') || promptLower.includes('stock')) {
    return 'finance'
  }
  
  if (promptLower.includes('education') || promptLower.includes('teaching') || 
      promptLower.includes('student') || promptLower.includes('learn')) {
    return 'education'
  }
  
  return ''
}

// 辅助函数：检查是否包含链接要求
function containsLinkRequirement(prompt: string): boolean {
  const promptLower = prompt.toLowerCase()
  return promptLower.includes('link') || promptLower.includes('website') || 
         promptLower.includes('source') || promptLower.includes('reference') ||
         promptLower.includes('verify') || promptLower.includes('check')
}

// 辅助函数：检查是否包含诚实性要求
function containsHonestyRequirement(prompt: string): boolean {
  const promptLower = prompt.toLowerCase()
  return promptLower.includes('honest') || promptLower.includes('truth') || 
         promptLower.includes('accurate') || promptLower.includes('fact') ||
         promptLower.includes('certain') || promptLower.includes('uncertain') ||
         promptLower.includes('fabricate') || promptLower.includes('make up')
}