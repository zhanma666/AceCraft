// 阿里云服务配置
export const ALIYUN_CONFIG = {
  // 阿里云百炼大模型服务
  BAILIAN: {
    API_ENDPOINT: process.env.NEXT_PUBLIC_ALIYUN_BAILIAN_ENDPOINT || 'https://dashscope.aliyuncs.com/api/v1',
    API_KEY: 'sk-c4068f135ebd473aa5e172d08eab72a1' // 使用提供的API密钥
  },
  
  // 阿里云语音服务
  SPEECH: {
    API_ENDPOINT: process.env.NEXT_PUBLIC_ALIYUN_SPEECH_ENDPOINT || 'https://nls-gateway.cn-shanghai.aliyuncs.com',
    API_KEY: process.env.NEXT_PUBLIC_ALIYUN_SPEECH_API_KEY || ''
  },
  
  // 阿里云视觉智能服务
  VISION: {
    API_ENDPOINT: process.env.NEXT_PUBLIC_ALIYUN_VISION_ENDPOINT || 'https://vision.aliyuncs.com',
    API_KEY: process.env.NEXT_PUBLIC_ALIYUN_VISION_API_KEY || ''
  },
  
  // 通义灵码 Qwen3-Coder
  LINGMA: {
    API_ENDPOINT: process.env.NEXT_PUBLIC_ALIYUN_LINGMA_ENDPOINT || 'https://lingma.aliyuncs.com',
    API_KEY: process.env.NEXT_PUBLIC_ALIYUN_LINGMA_API_KEY || ''
  }
};

// 检查API密钥是否配置
export const isAliyunConfigured = () => {
  return !!(
    ALIYUN_CONFIG.BAILIAN.API_KEY &&
    ALIYUN_CONFIG.SPEECH.API_KEY &&
    ALIYUN_CONFIG.VISION.API_KEY &&
    ALIYUN_CONFIG.LINGMA.API_KEY
  );
};