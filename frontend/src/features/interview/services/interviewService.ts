// 创建面试服务文件，用于处理面试相关的业务逻辑
export class InterviewService {
  static formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  static handleControlClick(
    action: 'start' | 'pause' | 'resume' | 'stop' | 'next' | 'finish',
    callbacks: {
      setCountdown: (countdown: number | null) => void;
      startRecording: () => void;
      pauseRecording: () => void;
      resumeRecording: () => void;
      stopRecording: () => void;
      onNextQuestion: () => void;
      onFinish: () => void;
    }
  ): void {
    switch (action) {
      case 'start':
        callbacks.setCountdown(3);
        break;
      case 'pause':
        callbacks.pauseRecording();
        break;
      case 'resume':
        callbacks.resumeRecording();
        break;
      case 'stop':
        callbacks.stopRecording();
        break;
      case 'next':
        callbacks.onNextQuestion();
        break;
      case 'finish':
        callbacks.onFinish();
        break;
      default:
        break;
    }
  }

  // 解析简历文件
  static async parseResume(file: File): Promise<{ content: string; summary: string }> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/interview', {
        method: 'POST',
        body: formData,
        headers: {
          'action': 'parse-resume'
        }
      });
      
      if (!response.ok) {
        throw new Error('简历解析失败');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Resume parsing error:', error);
      // 返回模拟数据
      return {
        content: '候选人具备丰富的项目管理经验，曾主导多个大型IT项目，熟悉敏捷开发流程，具备PMP认证。技术方面擅长Java开发，有微服务架构设计经验。',
        summary: '候选人是经验丰富的IT项目经理，擅长大型项目管理和技术架构设计，具备PMP认证和敏捷开发经验。'
      };
    }
  }

  // 生成面试问题
  static async generateQuestions(
    settings: any,
    resumeSummary?: string
  ): Promise<string[]> {
    try {
      const response = await fetch('/api/interview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'action': 'generate-questions'
        },
        body: JSON.stringify({
          settings,
          resumeSummary
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || `HTTP error! status: ${response.status}`;
        throw new Error(`问题生成失败: ${errorMessage}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Question generation error:', error);
      // 返回模拟数据
      return [
        '请简单介绍一下您的工作经历和技术背景。',
        '在您最近的项目中，遇到的最大技术挑战是什么？您是如何解决的？',
        '如果您需要在短时间内学习一项新技术并应用到项目中，您会如何做？',
        '请描述一次您在团队中解决冲突的经历。',
        '您如何评估和选择合适的技术方案？'
      ];
    }
  }
}