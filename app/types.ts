export interface HistoryRecord {
  id: string
  title: string
  originalPrompt: string
  optimizedPrompt: string
  timestamp: number
  isSmartMode: boolean
}

export interface User {
  username: string
  avatar: string
}

export interface Translations {
  [key: string]: {
    en: string
    zh: string
  }
}

export const translations: Translations = {
  appName: {
    en: 'Promptyoo-1',
    zh: 'Promptyoo-1'
  },
  newOptimization: {
    en: 'New optimization',
    zh: '新优化'
  },
  noHistory: {
    en: 'No history yet',
    zh: '暂无历史记录'
  },
  signIn: {
    en: 'Sign in',
    zh: '登录'
  },
  signUp: {
    en: 'Sign up',
    zh: '注册'
  },
  aiPromptOptimizer: {
    en: 'AI Prompt Optimizer',
    zh: 'AI提示词优化器'
  },
  startFromLine: {
    en: 'Start from a line. Create high-quality AI prompts with ease.',
    zh: '从一行开始。轻松创建高质量的AI提示词。'
  },
  yourPrompt: {
    en: 'Your prompt to be optimized',
    zh: '待优化的提示词'
  },
  promptPlaceholder: {
    en: 'e.g. "recommend me some prompt optimization tools"',
    zh: '例如："请为我推荐几个提示词优化工具"'
  },
  optimizePrompt: {
    en: 'Optimize prompt',
    zh: '优化提示词'
  },
  optimizedPrompt: {
    en: 'Optimized prompt',
    zh: '优化后的提示词'
  },
  optimizedPromptPlaceholder: {
    en: 'Your Optimized prompt will be displayed here. Optimize your prompt now!',
    zh: '优化后的提示词将显示在这里。立即优化您的提示词！'
  },
  copy: {
    en: 'Copy',
    zh: '复制'
  },
  copied: {
    en: 'Copied!',
    zh: '已复制！'
  },
  username: {
    en: 'Username',
    zh: '用户名'
  },
  password: {
    en: 'Password',
    zh: '密码'
  },
  confirmPassword: {
    en: 'Confirm Password',
    zh: '确认密码'
  },
  myProfile: {
    en: 'My profile',
    zh: '我的资料'
  },
  settings: {
    en: 'Settings',
    zh: '设置'
  },
  logOut: {
    en: 'Log out',
    zh: '退出登录'
  },
  changeAvatar: {
    en: 'Change Avatar',
    zh: '更换头像'
  },
  changePassword: {
    en: 'Change Password',
    zh: '修改密码'
  },
  newPassword: {
    en: 'New Password',
    zh: '新密码'
  },
  confirmNewPassword: {
    en: 'Confirm New Password',
    zh: '确认新密码'
  },
  save: {
    en: 'Save',
    zh: '保存'
  },
  cancel: {
    en: 'Cancel',
    zh: '取消'
  },
  deleteConfirm: {
    en: 'Are you sure you want to delete?',
    zh: '是否确认删除？'
  },
  today: {
    en: 'Today',
    zh: '今天'
  },
  yesterday: {
    en: 'Yesterday',
    zh: '昨天'
  },
  earlier: {
    en: 'Earlier',
    zh: '更早'
  },
  youAreExpert: {
    en: 'You are an expert.',
    zh: '你是专家。'
  },
  provideLinks: {
    en: 'Please provide webpage links for key points for verification.',
    zh: '请提供主要观点的网页链接，以便核实。'
  },
  beHonest: {
    en: 'If you encounter uncertain information, please be honest and do not fabricate.',
    zh: '如遇不确定信息，请如实告知，不要编造。'
  },
  optimizationSteps: {
    en: 'Please optimize the user\'s original prompt according to the following steps:\n\n1. Create an empty "assistant optimization prompt" to optimize the user\'s original prompt (see below).\n\n2. If the original prompt does not specify the role the AI should play, determine the relevant field based on the prompt content, then add "You are an expert in xxx field" after the "assistant optimization prompt". Here "xxx" refers to the professional field you determined based on the prompt.\n\n3. If the original prompt does not specify reply format requirements, add "Please provide webpage links for key points for verification" after the "assistant optimization prompt".\n\n4. If the original prompt does not mention user concerns about AI, add "If you encounter uncertain information, please be honest and do not fabricate" after the "assistant optimization prompt".\n\n5. Use the organized "assistant optimization prompt" to optimize the original prompt below. Ensure the optimized prompt is clear and fluent, and only provide the optimized prompt without additional explanations before or after the result prompt.',
    zh: '请按以下步骤优化用户给出的原始提示词：\n\n1. 创建一个空的"辅助优化提示词"，用于优化用户提供的原始提示词（见后文）。\n\n2. 如果原始提示词未指定AI要扮演的角色，请根据提示词内容确定相关领域，然后在"辅助优化提示词"后添加"你是xxx领域的专家"。这里的"xxx"指你根据提示词确定的专业领域。\n\n3. 如果原始提示词未说明回复格式要求，在"辅助优化提示词"后添加"请提供主要观点的网页链接，以便核实"。\n\n4. 如果原始提示词未提及用户对AI的顾虑，在"辅助优化提示词"后添加"如遇不确定信息，请如实告知，不要编造"。\n\n5. 使用整理好的"辅助优化提示词"优化下面的原始提示词。确保优化后的提示词清晰流畅，且只提供优化后的提示词，不要在结果提示词之前和之后附加其他说明。'
  },
  usersOriginalPrompt: {
    en: 'The user\'s original prompt is:',
    zh: '用户的原始提示词是：'
  }
}