import { NextRequest } from 'next/server';

// 阿里云服务配置
const ALIYUN_CONFIG = {
  // 阿里云百炼大模型服务
  BAILIAN_ENDPOINT: process.env.ALIYUN_BAILIAN_ENDPOINT || 'https://dashscope.aliyuncs.com/api/v1',
  BAILIAN_API_KEY: process.env.NEXT_PUBLIC_ALIYUN_BAILIAN_API_KEY || 'sk-c4068f135ebd473aa5e172d08eab72a1', // 使用环境变量或默认API密钥
  
  // 阿里云语音服务
  SPEECH_ENDPOINT: process.env.ALIYUN_SPEECH_ENDPOINT || 'https://nls-gateway.cn-shanghai.aliyuncs.com',
  SPEECH_API_KEY: process.env.NEXT_PUBLIC_ALIYUN_SPEECH_API_KEY || '',
  
  // 阿里云视觉智能服务
  VISION_ENDPOINT: process.env.ALIYUN_VISION_ENDPOINT || 'https://vision.aliyuncs.com',
  VISION_API_KEY: process.env.NEXT_PUBLIC_ALIYUN_VISION_API_KEY || '',
  
  // 通义灵码 Qwen3-Coder
  LINGMA_ENDPOINT: process.env.ALIYUN_LINGMA_ENDPOINT || 'https://lingma.aliyuncs.com',
  LINGMA_API_KEY: process.env.NEXT_PUBLIC_ALIYUN_LINGMA_API_KEY || ''
};

export async function POST(request: NextRequest) {
  const { action, data } = await request.json();
  
  // 检查API密钥是否配置
  const isAliyunConfigured = () => {
    return !!ALIYUN_CONFIG.BAILIAN_API_KEY && ALIYUN_CONFIG.BAILIAN_API_KEY !== 'sk-c4068f135ebd473aa5e172d08eab72a1';
  };
  
  // 不再检查API密钥配置，直接处理请求
  // if (!isAliyunConfigured()) {
  //   return new Response(
  //     JSON.stringify({ 
  //       error: '阿里云服务未配置',
  //       message: '请在环境变量中配置阿里云服务API密钥'
  //     }),
  //     { status: 500, headers: { 'Content-Type': 'application/json' } }
  //   );
  // }
  
  // 根据action分发处理函数
  switch (action) {
    case 'parse-resume':
      return handleParseResume(request);
    case 'generate-questions':
      return handleGenerateQuestions(request);
    case 'transcribe-audio':
      return handleTranscribeAudio(request);
    case 'analyze-video':
      return handleAnalyzeVideo(request);
    case 'evaluate-tech-answer':
      return handleEvaluateTechAnswer(request);
    default:
      return new Response(
        JSON.stringify({ error: '未知的操作' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
  }
}

// 处理简历解析请求
async function handleParseResume(request: NextRequest) {
  try {
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 模拟调用真实API
    const mockApiResponse = {
      content: '候选人具备丰富的项目管理经验，曾主导多个大型IT项目，熟悉敏捷开发流程，具备PMP认证。技术方面擅长Java开发，有微服务架构设计经验。',
      summary: '候选人是经验丰富的IT项目经理，擅长大型项目管理和技术架构设计，具备PMP认证和敏捷开发经验。'
    };
    
    return new Response(
      JSON.stringify(mockApiResponse),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: '简历解析失败',
        message: error instanceof Error ? error.message : '未知错误'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

// 处理问题生成请求
async function handleGenerateQuestions(request: NextRequest) {
  const { settings, resumeSummary } = await request.json();
  
  try {
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 基础问题
    const baseQuestions = [
      '请简单介绍一下您的工作经历和技术背景。',
      '在您最近的项目中，遇到的最大技术挑战是什么？您是如何解决的？',
      '如果您需要在短时间内学习一项新技术并应用到项目中，您会如何做？'
    ];
    
    // 高级问题
    const advancedQuestions = [
      '请描述一次您在团队中解决冲突的经历。',
      '您如何评估和选择合适的技术方案？',
      '在项目管理中，您如何平衡进度、质量和资源？'
    ];
    
    // 基于简历的个性化问题
    const resumeBasedQuestions = [];
    if (resumeSummary) {
      // 根据简历内容生成个性化问题
      if (resumeSummary.includes('项目管理') || resumeSummary.includes('项目经理')) {
        resumeBasedQuestions.push(
          '根据您的简历，您有丰富的项目管理经验。请分享一个您成功管理的复杂项目，并说明您是如何处理项目中的风险和变更的？',
          '在您的项目经历中，如何确保项目按时交付且满足质量要求？'
        );
      }
      
      if (resumeSummary.includes('Java') || resumeSummary.includes('开发')) {
        resumeBasedQuestions.push(
          `基于您的Java开发背景，能否谈谈您在${settings.position}岗位中如何应用技术解决业务问题？`,
          '在您的技术经历中，遇到过哪些性能优化的挑战？您是如何解决的？'
        );
      }
      
      if (resumeSummary.includes('架构') || resumeSummary.includes('设计')) {
        resumeBasedQuestions.push(
          '请结合您的架构设计经验，谈谈如何设计一个高并发、高可用的系统？',
          '在进行技术选型时，您会考虑哪些因素？'
        );
      }
    }
    
    // 根据难度返回不同数量和深度的问题
    let questions;
    if (settings.difficulty === 'hard') {
      questions = [...baseQuestions, ...advancedQuestions, ...resumeBasedQuestions];
    } else if (settings.difficulty === 'medium') {
      questions = [...baseQuestions, advancedQuestions[0], ...(resumeBasedQuestions.length > 0 ? [resumeBasedQuestions[0]] : [])];
    } else {
      questions = [...baseQuestions, ...(resumeBasedQuestions.length > 0 ? [resumeBasedQuestions[0]] : [])];
    }
    
    // 确保问题不重复
    const uniqueQuestions = new Set(questions);
    questions = Array.from(uniqueQuestions);
      
    // 如果问题数量不足，补充默认问题
    while (questions.length < 5) {
      questions.push(...baseQuestions);
      const tempSet: Set<string> = new Set(questions);
      questions = Array.from(tempSet);
    }
    
    return new Response(
      JSON.stringify(questions.slice(0, 5)), // 最多返回5个问题
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: '问题生成失败',
        message: error instanceof Error ? error.message : '未知错误'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

// 处理语音识别请求
async function handleTranscribeAudio(request: NextRequest) {
  try {
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // 模拟调用真实API
    const mockApiResponse = {
      text: "这是一个通过语音识别转换的文本示例。在实际应用中，这里会显示用户说话的实时转录文字。"
    };
    
    return new Response(
      JSON.stringify(mockApiResponse),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: '语音识别失败',
        message: error instanceof Error ? error.message : '未知错误'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

// 处理视频分析请求
async function handleAnalyzeVideo(request: NextRequest) {
  try {
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 模拟调用真实API
    const mockApiResponse = {
      visualScore: 85,
      eyeContact: 80,
      facialExpression: 88,
      posture: 90,
      feedback: '视觉表现良好，保持了适当的眼神交流和自然的面部表情。'
    };
    
    return new Response(
      JSON.stringify(mockApiResponse),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: '视频分析失败',
        message: error instanceof Error ? error.message : '未知错误'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

// 处理技术评估请求
async function handleEvaluateTechAnswer(request: NextRequest) {
  const { question, answer } = await request.json();
  
  try {
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 模拟调用真实API
    const mockApiResponse = {
      technicalScore: 88,
      completeness: 85,
      accuracy: 90,
      feedback: '技术回答完整且准确，展示了扎实的专业知识。建议可以进一步补充实际应用案例。'
    };
    
    return new Response(
      JSON.stringify(mockApiResponse),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: '技术评估失败',
        message: error instanceof Error ? error.message : '未知错误'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}