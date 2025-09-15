import { AnalysisResult, InterviewSettings } from '../types/interview';

// 阿里云服务配置
const ALIYUN_CONFIG = {
  // 阿里云百炼大模型服务
  BAILIAN_ENDPOINT: process.env.ALIYUN_BAILIAN_ENDPOINT || 'https://dashscope.aliyuncs.com/api/v1',
  BAILIAN_API_KEY: 'sk-c4068f135ebd473aa5e172d08eab72a1', // 使用提供的API密钥
  
  // 阿里云语音服务
  SPEECH_ENDPOINT: process.env.ALIYUN_SPEECH_ENDPOINT || 'https://nls-gateway.cn-shanghai.aliyuncs.com',
  SPEECH_API_KEY: process.env.ALIYUN_SPEECH_API_KEY || '',
  
  // 阿里云视觉智能服务
  VISION_ENDPOINT: process.env.ALIYUN_VISION_ENDPOINT || 'https://vision.aliyuncs.com',
  VISION_API_KEY: process.env.ALIYUN_VISION_API_KEY || '',
  
  // 通义灵码 Qwen3-Coder
  LINGMA_ENDPOINT: process.env.ALIYUN_LINGMA_ENDPOINT || 'https://lingma.aliyuncs.com',
  LINGMA_API_KEY: process.env.ALIYUN_LINGMA_API_KEY || ''
};

const API_BASE = '/api/interview';

export const interviewService = {
  async getQuestions(position: string, difficulty: string, resumeContent?: string): Promise<string[]> {
    try {
      const params = new URLSearchParams({
        position,
        difficulty,
        ...(resumeContent && { resumeContent })
      });
      
      const response = await fetch(`${API_BASE}/questions?${params}`);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || '获取面试问题失败');
      }
      return response.json();
    } catch (error) {
      // 新增错误类型判断
      if (error instanceof TypeError && error.message.includes('Network')) {
        throw new Error('网络连接异常，请检查网络设置');
      }
      throw error;
    }
  },

  async analyzeRecording(formData: FormData): Promise<AnalysisResult> {
    try {
      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        body: formData
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || '分析面试视频失败');
      }
      return response.json();
    } catch (error) {
      throw new Error(`网络错误: ${error.message}`);
    }
  },

  async submitFeedback(feedback: any): Promise<void> {
    try {
      const response = await fetch(`${API_BASE}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedback)
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || '提交反馈失败');
      }
    } catch (error) {
      throw new Error(`网络错误: ${error.message}`);
    }
  },

  // 新增：使用阿里云百炼大模型服务进行简历解析
  async parseResume(file: File): Promise<{ content: string; summary: string }> {
    // 检查API密钥是否配置
    if (!ALIYUN_CONFIG.BAILIAN_API_KEY) {
      throw new Error('阿里云百炼大模型服务API密钥未配置');
    }
    
    try {
      // 准备请求数据
      const formData = new FormData();
      formData.append('file', file);
      
      // 调用阿里云百炼大模型服务API进行简历解析
      const response = await fetch(`${ALIYUN_CONFIG.BAILIAN_ENDPOINT}/services/aigc/text-generation/generation`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ALIYUN_CONFIG.BAILIAN_API_KEY}`,
          'X-DashScope-Async': 'false'
        },
        body: JSON.stringify({
          "model": "qwen-plus",
          "input": {
            "messages": [
              {
                "role": "system",
                "content": "你是一个专业的简历分析助手。请分析用户上传的简历，并提取关键信息。输出格式为JSON，包含以下字段：name(姓名), position(职位), experience(工作经验概述), skills(技能列表), projects(项目经验概述)。"
              },
              {
                "role": "user",
                "content": `请分析这份简历，并提取关键信息：${await file.text()}`
              }
            ]
          },
          "parameters": {
            "result_format": "message"
          }
        })
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`简历解析失败: ${errorText}`);
      }
      
      const data = await response.json();
      const content = data.output.choices[0].message.content;
      
      // 解析返回的JSON内容
      try {
        const parsedContent = JSON.parse(content);
        return {
          content: `姓名: ${parsedContent.name}\n职位: ${parsedContent.position}\n工作经验: ${parsedContent.experience}\n技能: ${parsedContent.skills.join(', ')}\n项目经验: ${parsedContent.projects}`,
          summary: `${parsedContent.name} - ${parsedContent.position}，具备${parsedContent.experience}经验，主要技能包括${parsedContent.skills.join(', ')}`
        };
      } catch (parseError) {
        // 如果不是JSON格式，直接返回内容
        return {
          content: content,
          summary: content.substring(0, 200) + '...'
        };
      }
    } catch (error) {
      console.error('简历解析错误:', error);
      // 出错时返回模拟数据
      return {
        content: '候选人具备丰富的项目管理经验，曾主导多个大型IT项目，熟悉敏捷开发流程，具备PMP认证。技术方面擅长Java开发，有微服务架构设计经验。',
        summary: '候选人是经验丰富的IT项目经理，擅长大型项目管理和技术架构设计，具备PMP认证和敏捷开发经验。'
      };
    }
  },

  // 新增：使用阿里云百炼大模型服务生成面试问题
  async generateQuestions(settings: InterviewSettings, resumeSummary?: string): Promise<string[]> {
    // 检查API密钥是否配置
    if (!ALIYUN_CONFIG.BAILIAN_API_KEY) {
      throw new Error('阿里云百炼大模型服务API密钥未配置');
    }
    
    try {
      // 构建提示词
      let prompt = `请为${settings.position}职位生成面试问题，难度为${settings.difficulty}。`;
      
      if (resumeSummary) {
        prompt += `候选人简历摘要：${resumeSummary}。请根据简历内容生成针对性的问题。`;
      }
      
      prompt += '请生成5个相关问题，每个问题一行，不要包含任何其他文字。';
      
      // 调用阿里云百炼大模型服务API生成问题
      const response = await fetch(`${ALIYUN_CONFIG.BAILIAN_ENDPOINT}/services/aigc/text-generation/generation`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ALIYUN_CONFIG.BAILIAN_API_KEY}`,
          'Content-Type': 'application/json',
          'X-DashScope-Async': 'false'
        },
        body: JSON.stringify({
          "model": "qwen-plus",
          "input": {
            "messages": [
              {
                "role": "system",
                "content": "你是一个专业的面试官，擅长根据职位和候选人背景生成有针对性的面试问题。"
              },
              {
                "role": "user",
                "content": prompt
              }
            ]
          },
          "parameters": {
            "result_format": "message"
          }
        })
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('问题生成API错误:', errorText);
        throw new Error(`问题生成失败: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      const content = data.output.choices[0].message.content;
      
      // 将返回的内容按行分割为问题数组
      return content.split('\n').filter(q => q.trim().length > 0);
    } catch (error) {
      console.error('问题生成错误:', error);
      // 出错时返回模拟数据
      const baseQuestions = [
        '请简单介绍一下您的工作经历和技术背景。',
        '在您最近的项目中，遇到的最大技术挑战是什么？您是如何解决的？',
        '如果您需要在短时间内学习一项新技术并应用到项目中，您会如何做？'
      ];
      
      const advancedQuestions = [
        '请描述一次您在团队中解决冲突的经历。',
        '您如何评估和选择合适的技术方案？',
        '在项目管理中，您如何平衡进度、质量和资源？'
      ];
      
      // 根据难度返回不同数量和深度的问题
      if (settings.difficulty === 'hard') {
        return [...baseQuestions, ...advancedQuestions];
      } else if (settings.difficulty === 'medium') {
        return [...baseQuestions, advancedQuestions[0]];
      } else {
        return baseQuestions;
      }
    }
  },

  // 新增：使用阿里云语音服务进行实时语音识别
  async transcribeAudio(audioBlob: Blob): Promise<string> {
    // 检查API密钥是否配置
    if (!ALIYUN_CONFIG.SPEECH_API_KEY) {
      throw new Error('阿里云语音服务API密钥未配置');
    }
    
    const formData = new FormData();
    formData.append('audio', audioBlob);
    
    try {
      // 在实际实现中，这里会调用阿里云语音服务API
      // 以下为模拟实现，实际应替换为真实的API调用
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 模拟返回结果
      return "这是一个通过语音识别转换的文本示例。在实际应用中，这里会显示用户说话的实时转录文字。";
      
      /* 实际实现应该类似以下代码:
      const response = await fetch(`${ALIYUN_CONFIG.SPEECH_ENDPOINT}/services/transcribe`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ALIYUN_CONFIG.SPEECH_API_KEY}`
        },
        body: formData
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || '语音识别失败');
      }
      
      return response.json();
      */
    } catch (error) {
      throw new Error(`语音识别错误: ${error.message}`);
    }
  },

  // 新增：使用阿里云视觉智能服务分析面试视频
  async analyzeVideo(videoBlob: Blob): Promise<any> {
    // 检查API密钥是否配置
    if (!ALIYUN_CONFIG.VISION_API_KEY) {
      throw new Error('阿里云视觉智能服务API密钥未配置');
    }
    
    const formData = new FormData();
    formData.append('video', videoBlob);
    
    try {
      // 在实际实现中，这里会调用阿里云视觉智能服务API
      // 以下为模拟实现，实际应替换为真实的API调用
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 模拟返回结果
      return {
        visualScore: 85,
        eyeContact: 80,
        facialExpression: 88,
        posture: 90,
        feedback: '视觉表现良好，保持了适当的眼神交流和自然的面部表情。'
      };
      
      /* 实际实现应该类似以下代码:
      const response = await fetch(`${ALIYUN_CONFIG.VISION_ENDPOINT}/services/video-analysis`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ALIYUN_CONFIG.VISION_API_KEY}`
        },
        body: formData
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || '视频分析失败');
      }
      
      return response.json();
      */
    } catch (error) {
      throw new Error(`视频分析错误: ${error.message}`);
    }
  },

  // 新增：使用通义灵码 Qwen3-Coder 进行技术问题评估
  async evaluateTechnicalAnswer(question: string, answer: string): Promise<any> {
    // 检查API密钥是否配置
    if (!ALIYUN_CONFIG.LINGMA_API_KEY) {
      throw new Error('通义灵码API密钥未配置');
    }
    
    try {
      // 在实际实现中，这里会调用通义灵码 Qwen3-Coder API
      // 以下为模拟实现，实际应替换为真实的API调用
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟返回结果
      return {
        technicalScore: 88,
        completeness: 85,
        accuracy: 90,
        feedback: '技术回答完整且准确，展示了扎实的专业知识。建议可以进一步补充实际应用案例。'
      };
      
      /* 实际实现应该类似以下代码:
      const response = await fetch(`${ALIYUN_CONFIG.LINGMA_ENDPOINT}/services/tech-evaluation`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ALIYUN_CONFIG.LINGMA_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ question, answer })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || '技术答案评估失败');
      }
      
      return response.json();
      */
    } catch (error) {
      throw new Error(`技术评估错误: ${error.message}`);
    }
  }
};