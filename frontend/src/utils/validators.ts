/**
 * 数据验证工具函数
 */

// 面试设置验证
export const validateInterviewSettings = (settings: any) => {
  const errors: string[] = [];
  
  if (!settings) {
    errors.push('面试设置不能为空');
    return errors;
  }
  
  if (!settings.examType || typeof settings.examType !== 'string' || settings.examType.trim() === '') {
    errors.push('请选择考试类型');
  }
  
  if (!settings.position || typeof settings.position !== 'string' || settings.position.trim() === '') {
    errors.push('请输入应聘职位');
  }
  
  if (!settings.difficulty || !['easy', 'medium', 'hard'].includes(settings.difficulty)) {
    errors.push('请选择有效的面试难度');
  }
  
  if (typeof settings.duration !== 'number' || settings.duration < 5 || settings.duration > 60) {
    errors.push('请选择有效的面试时长（5-60分钟）');
  }
  
  return errors;
};

// 试卷验证
export const validatePaper = (paper: any) => {
  const errors: string[] = [];
  
  if (!paper) {
    errors.push('试卷数据不能为空');
    return errors;
  }
  
  if (!paper.examTypeId || typeof paper.examTypeId !== 'number') {
    errors.push('请选择考试类型');
  }
  
  if (!paper.title || typeof paper.title !== 'string' || paper.title.trim() === '') {
    errors.push('请输入试卷标题');
  }
  
  if (paper.title.length > 100) {
    errors.push('试卷标题不能超过100个字符');
  }
  
  if (paper.content && typeof paper.content !== 'string') {
    errors.push('试卷内容格式不正确');
  }
  
  return errors;
};

// 用户输入通用验证
export const validateUserInput = (input: string, maxLength: number = 1000) => {
  const errors: string[] = [];
  
  if (typeof input !== 'string') {
    errors.push('输入内容格式不正确');
    return errors;
  }
  
  if (input.trim() === '') {
    errors.push('输入内容不能为空');
  }
  
  if (input.length > maxLength) {
    errors.push(`输入内容不能超过${maxLength}个字符`);
  }
  
  // 检查是否包含潜在的恶意脚本
  if (/<script[^>]*>.*?<\/script>/gi.test(input)) {
    errors.push('输入内容包含非法脚本代码');
  }
  
  return errors;
};