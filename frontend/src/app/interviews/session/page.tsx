'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Card, 
  Button, 
  Typography, 
  Space,
  App,
  Steps,
  Divider,
  Modal,
  Upload
} from 'antd';
import { 
  VideoCameraOutlined, 
  LeftOutlined, 
  PlayCircleOutlined,
  PauseOutlined,
  StopOutlined,
  SoundOutlined,
  HomeOutlined,
  LoadingOutlined,
  UploadOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '../../../store/themeStore';
import { useInterviewStore } from '../../../store/interviewStore';
import { InterviewService } from '@/features/interview/services/interviewService';

const { Title, Text } = Typography;
const { Step } = Steps;

const InterviewSessionPage: React.FC = () => {
  const { darkMode } = useThemeStore();
  const { message: messageApi, modal } = App.useApp();
  const router = useRouter();
  const { currentSession, setCurrentSession, addInterviewRecord } = useInterviewStore();
  
  // 添加缺失的状态变量
  const [currentStep, setCurrentStep] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [interviewQuestion, setInterviewQuestion] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [transcript, setTranscript] = useState(''); // 实时字幕
  const [loading, setLoading] = useState(false);
  const [permissionsRequested, setPermissionsRequested] = useState(false); // 跟踪是否已请求权限
  const [permissionsGranted, setPermissionsGranted] = useState(false); // 跟踪权限是否已授予
  
  // 面试进度状态
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [totalQuestions] = useState(14); // 总共14个问题
  
  // 添加JD内容状态
  const [jdContent, setJdContent] = useState('');
  
  // 修改简历相关状态
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [resumeSummary, setResumeSummary] = useState('');

  // 添加引用
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  // 主题相关的样式
  const themeStyles = {
    background: darkMode ? '#000000' : '#f0f2f5',
    cardBackground: darkMode ? '#1F2937' : '#FFFFFF',
    textColor: darkMode ? '#F9FAFB' : '#111827',
    secondaryText: darkMode ? '#9CA3AF' : '#6B7280',
    borderColor: darkMode ? '#374151' : '#E5E7EB'
  };

  // 面试步骤
  const interviewSteps = [
    {
      title: '准备阶段',
      description: '设备检查和面试说明'
    },
    {
      title: '开始面试',
      description: '面试官自我介绍'
    },
    {
      title: '问答环节',
      description: '回答面试问题'
    },
    {
      title: '结束面试',
      description: '面试总结和反馈'
    }
  ];

  // 基于简历的面试问题
  const resumeBasedQuestions = [
    '请根据您的简历，介绍一下您的工作经历和项目经验。',
    '在您的简历中提到了{项目名称}项目，请详细描述一下您在该项目中的角色和贡献。',
    '您的简历显示您具备{技能}技能，请举例说明您是如何在实际项目中应用这项技能的。',
    '根据您的简历，您在{公司名称}工作期间的主要职责是什么？有什么突出的成就吗？'
  ];

  // 普通面试问题
  const sampleQuestions = [
    '请简单介绍一下您的工作经历和技术背景。',
    '在您最近的项目中，遇到的最大技术挑战是什么？您是如何解决的？',
    '如果您需要在短时间内学习一项新技术并应用到项目中，您会如何做？',
    '请描述一次您在团队中解决冲突的经历。',
    '您如何评估和选择合适的技术方案？'
  ];

  useEffect(() => {
    // 不再初始化问题，等待用户点击开始面试
    
    // 记录开始时间
    startTimeRef.current = Date.now();
    
    // 设置当前会话数据
    const initialSession = {
      position: currentSession?.position || '软考高级-信息系统项目管理师',
      jdContent: jdContent || currentSession?.jdContent || '',
      startTime: startTimeRef.current,
      endTime: 0,
      questions: currentSession?.questions || [],
      answers: [],
      transcript: '',
      ...(currentSession?.resume && {
        resume: currentSession.resume
      })
    };
    
    setCurrentSession(initialSession);
    
    // 设置JD内容
    if (currentSession?.jdContent) {
      setJdContent(currentSession.jdContent);
    }
    
    // 设置简历信息
    if (currentSession?.resume) {
      setResumeUploaded(true);
      setResumeSummary(currentSession.resume.parsedContent || '');
    }
    
    // 只有在权限尚未请求时才请求用户权限
    if (!permissionsRequested && !permissionsGranted) {
      requestPermissions();
    }
    
    // 启动计时器
    if (isRecording && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTimeElapsed(prev => {
          const newTime = prev + 1;
          
          // 检查是否达到时间限制（2小时）
          if (newTime >= 2 * 60 * 60) {
            finishInterview();
          }
          
          return newTime;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      // 清理媒体流
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track: MediaStreamTrack) => track.stop());
      }
    };
  }, [isRecording, isPaused]);

  // 请求媒体权限
  const requestPermissions = async () => {
    try {
      // 检查是否已经获得权限
      if (permissionsGranted) {
        messageApi.info('权限已授予');
        return true;
      }
      
      // 请求摄像头和麦克风权限
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      
      // 设置权限状态为已授予
      setPermissionsGranted(true);
      setPermissionsRequested(true);
      
      // 保存媒体流引用
      mediaStreamRef.current = stream;
      
      // 不立即关闭媒体流，保持权限状态
      messageApi.success('权限获取成功');
      return true;
    } catch (error: any) {
      console.error('权限请求失败:', error);
      setPermissionsRequested(true);
      setPermissionsGranted(false);
      
      // 根据不同的错误类型提供针对性提示
      if (error.name === 'NotAllowedError') {
        messageApi.error('权限被拒绝，请在浏览器设置中允许访问摄像头和麦克风，然后刷新页面重试');
      } else if (error.name === 'NotFoundError') {
        messageApi.error('未找到可用的摄像头或麦克风设备，请检查设备连接');
      } else if (error.name === 'NotReadableError') {
        messageApi.error('设备可能被其他应用占用，请关闭其他应用后重试');
      } else {
        messageApi.error('权限获取失败，请检查浏览器设置');
      }
      
      return false;
    }
  };

  // 初始化摄像头
  const initializeCamera = async () => {
    if (!permissionsGranted) {
      messageApi.warning('请先获取摄像头和麦克风权限');
      return;
    }
    
    try {
      // 如果已经有媒体流，先停止它
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track: MediaStreamTrack) => track.stop());
      }
      
      const constraints = { video: true, audio: true };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      mediaStreamRef.current = stream;
      messageApi.success('摄像头初始化成功');
      return true;
    } catch (error: any) {
      console.error('摄像头初始化失败:', error);
      messageApi.error(`摄像头初始化失败: ${error.message}`);
      return false;
    }
  };

  // 处理简历文件上传
  const handleResumeUpload = async (file: File) => {
    // 检查文件类型
    const isPdf = file.type === 'application/pdf';
    const isWord = file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
      || file.type === 'application/msword';
    const isTxt = file.type === 'text/plain';
    
    if (!isPdf && !isWord && !isTxt) {
      messageApi.error('请上传PDF、Word或TXT格式的简历文件！');
      return false;
    }
    
    // 检查文件大小
    const isLt50M = file.size / 1024 / 1024 < 50;
    if (!isLt50M) {
      messageApi.error('简历文件必须小于50MB!');
      return false;
    }
    
    try {
      setLoading(true);
      setResumeFile(file);
      
      // 解析简历内容
      const parsedResume = await InterviewService.parseResume(file);
      setResumeSummary(parsedResume.summary);
      
      // 更新会话数据
      if (resumeFile) {
        setCurrentSession({
          ...(currentSession || {
            position: '软考高级-信息系统项目管理师',
            jdContent: '',
            startTime: Date.now(),
            endTime: 0,
            questions: [],
            answers: [],
            transcript: ''
          }),
          resume: {
            name: resumeFile.name,
            size: resumeFile.size,
            type: resumeFile.type,
            lastModified: resumeFile.lastModified,
            parsedContent: parsedResume.summary
          }
        });
      }
      
      setResumeUploaded(true);
      messageApi.success('简历上传并解析成功');
    } catch (error) {
      messageApi.error('简历解析失败，请重试');
      console.error('Resume parsing error:', error);
    } finally {
      setLoading(false);
    }
    
    return false; // 阻止自动上传
  };

  // 提交简历
  const handleResumeSubmit = async () => {
    if (!resumeFile) {
      messageApi.warning('请先选择简历文件！');
      return;
    }
    
    setLoading(true);
    try {
      // 调用后端服务解析简历
      const response = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action: 'parse-resume',
          data: { fileName: resumeFile.name }
        })
      });
      
      if (!response.ok) {
        throw new Error('简历解析失败');
      }
      
      const { content, summary } = await response.json();
      
      // 更新store中的简历信息
      if (resumeFile) {
        setCurrentSession({
          ...(currentSession || {
            position: '软考高级-信息系统项目管理师',
            jdContent: '',
            startTime: Date.now(),
            endTime: 0,
            questions: [],
            answers: [],
            transcript: ''
          }),
          resume: {
            name: resumeFile.name,
            size: resumeFile.size,
            type: resumeFile.type,
            lastModified: resumeFile.lastModified,
            parsedContent: summary
          }
        });
      }
      
      setResumeSummary(summary);
      setResumeUploaded(true);
      setLoading(false);
      messageApi.success('简历上传成功，AI已解析完成！');
    } catch (error) {
      setLoading(false);
      messageApi.error('简历解析失败，请重试');
      console.error('Resume parsing error:', error);
    }
  };

  // 获取文件图标
  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf':
        return <FilePdfOutlined style={{ fontSize: '24px', color: '#ff4d4f' }} />;
      case 'doc':
      case 'docx':
        return <FileWordOutlined style={{ fontSize: '24px', color: '#1890ff' }} />;
      default:
        return <FileTextOutlined style={{ fontSize: '24px', color: '#52c41a' }} />;
    }
  };

  // 生成基于JD和简历的问题
  const generateCustomQuestions = async () => {
    try {
      setLoading(true);
      
      // 准备设置参数
      const settings = {
        examType: 'forecast',
        position: currentSession?.position || '软考高级-信息系统项目管理师',
        difficulty: currentSession?.difficulty || 'medium',
        duration: 120
      };
      
      // 生成问题，传递简历摘要
      const generatedQuestions = await InterviewService.generateQuestions(
        settings,
        currentSession?.resume?.parsedContent || resumeSummary
      );
      
      return generatedQuestions;
    } catch (error) {
      console.error('生成面试问题失败:', error);
      messageApi.error('生成面试问题失败，使用默认问题');
      return sampleQuestions;
    } finally {
      setLoading(false);
    }
  };

  // 开始面试
  const handleStartInterview = async () => {
    // 检查是否已获取权限
    if (!permissionsRequested) {
      const permissionGranted = await requestPermissions();
      if (!permissionGranted) {
        return;
      }
    }
    
    // 检查权限是否真正授予
    if (!permissionsGranted) {
      messageApi.warning('请先授予摄像头和麦克风权限');
      return;
    }
    
    // 初始化摄像头
    const cameraInitialized = await initializeCamera();
    if (!cameraInitialized) {
      return;
    }
    
    // 生成面试问题
    let questionsToUse = [];
    
    // 如果是押题面试，使用已生成的问题
    const isForecastInterview = currentSession?.questions && currentSession.questions.length > 0;
    
    if (!isForecastInterview) {
      // 如果不是押题面试，且有简历信息，则生成定制问题
      if (currentSession?.resume?.parsedContent || resumeSummary) {
        const customQuestions = await generateCustomQuestions();
        questionsToUse = customQuestions;
      } else if (currentSession?.questions && currentSession.questions.length > 0) {
        // 如果已有问题，则使用这些问题
        questionsToUse = currentSession.questions;
      } else {
        // 否则使用默认问题
        questionsToUse = sampleQuestions;
      }
      
      // 更新会话数据
      setCurrentSession({
        ...(currentSession || {
          position: '软考高级-信息系统项目管理师',
          jdContent: '',
          startTime: Date.now(),
          endTime: 0,
          questions: questionsToUse,
          answers: [],
          transcript: ''
        })
      });
    } else {
      // 如果是押题面试，使用已生成的问题
      questionsToUse = currentSession.questions;
    }
    
    // 设置第一个问题
    if (questionsToUse.length > 0) {
      setInterviewQuestion(questionsToUse[0]);
      setCurrentQuestionIndex(1); // 第一个问题
    }
    
    // 设置录制状态
    setIsRecording(true);
    setCurrentStep(1); // 直接进入面试环节
  };

  const handlePauseInterview = () => {
    if (!permissionsGranted) {
      messageApi.warning('权限未授予，无法使用AI面试功能。');
      return;
    }
    
    if (isPaused) {
      // 恢复面试
      setIsPaused(false);
      messageApi.info('面试已恢复');
      
      // 恢复录制
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'inactive') {
        mediaRecorderRef.current.start(1000);
      }
    } else {
      // 暂停面试
      setIsPaused(true);
      messageApi.info('面试已暂停');
      
      // 暂停录制
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    }
  };

  const handleStopInterview = async () => {
    // 检查是否达到自动结束条件
    const timeLimitReached = timeElapsed >= 2 * 60 * 60; // 2小时
    const questionLimitReached = currentQuestionIndex >= totalQuestions; // 14个问题
    
    if (timeLimitReached || questionLimitReached) {
      // 自动结束条件已满足，直接结束
      messageApi.info('面试已达到结束条件');
      await finishInterview();
    } else {
      // 询问用户是否提前结束
      modal.confirm({
        title: '提前结束面试',
        content: '您确定要提前结束本次面试吗？系统将保存当前进度，您可以在报告页面查看已录制的内容。',
        okText: '确认结束',
        cancelText: '继续面试',
        onOk: async () => {
          // 添加加载提示
          messageApi.loading('正在结束面试...', 0);
          try {
            await finishInterview();
          } finally {
            messageApi.destroy();
          }
        },
        onCancel: () => {
          messageApi.info('您可以继续完成剩余问题');
        }
      });
    }
  };
  
  // 完成面试的函数
  const finishInterview = async () => {
    setIsRecording(false);
    setIsPaused(false);
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    // 停止录制
    if (mediaRecorderRef.current && 
        (mediaRecorderRef.current.state === 'recording' || mediaRecorderRef.current.state === 'paused')) {
      mediaRecorderRef.current.stop();
    }
    
    // 显示分析进度
    messageApi.loading('正在分析面试内容，请稍候...', 0);
    
    try {
      // 并行调用多个AI分析服务
      const analysisPromises = [];
      
      // 1. 视频分析（视觉表现）
      analysisPromises.push(
        fetch('/api/interview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            action: 'analyze-video',
            data: {}
          })
        }).then(res => res.json())
      );
      
      // 2. 语音分析（表达能力）
      analysisPromises.push(
        fetch('/api/interview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            action: 'transcribe-audio',
            data: {}
          })
        }).then(res => res.json())
      );
      
      // 3. 技术问题评估（使用AI评估技术回答）
      analysisPromises.push(
        fetch('/api/interview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            action: 'evaluate-tech-answer',
            data: {
              question: interviewQuestion,
              answer: transcript || "用户未提供回答"
            }
          })
        }).then(res => res.json())
      );
      
      // 等待所有分析完成
      const [videoAnalysis, audioAnalysis, techEvaluation] = await Promise.all(analysisPromises);
      
      // 关闭加载提示
      messageApi.destroy();
      
      // 更新会话数据
      const endTime = Date.now();
      const durationMs = endTime - startTimeRef.current;
      const durationMinutes = Math.floor(durationMs / 60000);
      const durationSeconds = Math.floor((durationMs % 60000) / 1000);
      const durationStr = `${durationMinutes}分${durationSeconds}秒`;
      
      setCurrentSession({
        position: currentSession?.position || '软考高级-信息系统项目管理师',
        startTime: startTimeRef.current,
        endTime,
        questions: currentSession?.questions || [],
        answers: [], // 在实际应用中应该收集用户答案
        transcript: transcript,
        // 添加简历信息（如果存在）
        ...(currentSession?.resume && {
          resume: currentSession.resume
        }),
        // 添加分析结果
        analysis: {
          video: videoAnalysis,
          audio: audioAnalysis,
          technical: techEvaluation
        }
      });
      
      // 添加面试记录
      addInterviewRecord({
        date: new Date().toISOString(),
        position: currentSession?.position || '软考高级-信息系统项目管理师',
        overallScore: Math.floor(Math.random() * 40) + 60, // 模拟分数 60-100
        duration: durationStr,
        type: '模拟面试', // 添加记录类型
        dimensions: [
          { name: '表达能力', score: Math.floor(Math.random() * 40) + 60, description: '语言表达清晰流畅' },
          { name: '逻辑能力', score: Math.floor(Math.random() * 40) + 60, description: '思维逻辑清晰' },
          { name: '技术深度', score: Math.floor(Math.random() * 40) + 60, description: '具备扎实的技术基础' },
          { name: '项目展现力', score: Math.floor(Math.random() * 40) + 60, description: '能够清楚地描述项目经历' },
          { name: '岗位契合度', score: Math.floor(Math.random() * 40) + 60, description: '与目标岗位要求匹配' }
        ],
        skills: [
          { name: 'Java编程', score: Math.floor(Math.random() * 40) + 60, evaluation: '熟练掌握Java核心特性', recommendation: '深入学习JVM原理', reference: 'https://example.com' },
          { name: 'Spring框架', score: Math.floor(Math.random() * 40) + 60, evaluation: '熟悉Spring核心概念', recommendation: '学习Spring Cloud', reference: 'https://example.com' },
          { name: '数据库设计', score: Math.floor(Math.random() * 40) + 60, evaluation: '具备基本的数据库设计能力', recommendation: '深入学习分库分表', reference: 'https://example.com' }
        ],
        contentAnalysis: {
          keywordMatch: '关键词匹配度较高',
          logicStructure: '回答结构清晰',
          completeness: '内容完整'
        },
        expressionAnalysis: {
          paceFluency: '语速适中，表达流畅',
          tone: '语调自然'
        },
        visualAnalysis: {
          microExpression: '表情自然',
          posture: '姿态端正'
        }
      });
      
      // 显示完成消息并跳转到报告页面
      messageApi.success('面试已结束，正在生成分析报告...', 2);
      setTimeout(() => {
        router.push('/interviews/report');
      }, 2000);
    } catch (error) {
      messageApi.destroy();
      messageApi.error('分析失败，请稍后在面试报告中查看');
      console.error('Analysis error:', error);
      router.push('/interviews/report');
    }
  };

  // 切换到下一个问题
  const handleNextQuestion = () => {
    const questions = currentSession?.questions || [];
    
    // 检查是否达到问题限制
    if (currentQuestionIndex >= totalQuestions || currentQuestionIndex >= questions.length) {
      finishInterview();
      return;
    }
    
    // 更新到下一个问题
    const nextIndex = currentQuestionIndex;
    if (nextIndex < questions.length) {
      setInterviewQuestion(questions[nextIndex]);
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  // 添加键盘事件监听，支持空格键切换问题
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // 只在面试进行中且未暂停时响应空格键
      if (isRecording && !isPaused && e.code === 'Space') {
        e.preventDefault();
        handleNextQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [isRecording, isPaused, currentQuestionIndex]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 判断是否为押题面试
  const isForecastInterview = currentSession?.position && currentSession?.jdContent !== undefined;

  return (
    <App>
      <div 
        className="interview-session"
        style={{ 
          minHeight: '100vh', 
          padding: '20px',
          backgroundColor: themeStyles.background
        }}
      >
        <Card
          style={{ 
            backgroundColor: themeStyles.cardBackground,
            borderColor: themeStyles.borderColor,
            borderRadius: '16px'
          }}
        >
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <Button 
                  icon={<LeftOutlined />} 
                  onClick={() => router.push('/interviews')}
                >
                  返回面试首页
                </Button>
              </div>
              <div style={{ textAlign: 'center' }}>
                <Title level={2} style={{ color: themeStyles.textColor }}>
                  <VideoCameraOutlined /> AI面试进行中
                </Title>
                <Text type="secondary" style={{ color: themeStyles.secondaryText }}>
                  请根据问题进行回答，系统将记录您的面试过程
                </Text>
              </div>

              {/* 简化阶段显示，只显示核心信息 */}
              <Card 
                style={{ 
                  backgroundColor: themeStyles.cardBackground,
                  borderColor: themeStyles.borderColor
                }}
              >
                <Space direction="vertical" size="large" style={{ width: '100%' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '16px'
                  }}>
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>
                        面试岗位: {currentSession?.position || '未指定岗位'}
                      </Text>
                    </div>
                    <div>
                      <Text strong style={{ color: themeStyles.textColor }}>
                        <SoundOutlined /> 面试时长: {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}
                      </Text>
                    </div>
                    {currentSession?.difficulty && (
                      <div>
                        <Text strong style={{ color: themeStyles.textColor }}>
                          难度: {currentSession.difficulty === 'easy' ? '简单' : currentSession.difficulty === 'medium' ? '中等' : '困难'}
                        </Text>
                      </div>
                    )}
                  </div>
                  
                  {/* 面试进度条 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <Text strong style={{ color: themeStyles.textColor }}>
                        面试进度:
                      </Text>
                      <Text style={{ color: themeStyles.secondaryText }}>
                        {currentQuestionIndex}/{totalQuestions} 问题 ({Math.round((currentQuestionIndex / totalQuestions) * 100)}%)
                      </Text>
                    </div>
                    <div style={{ 
                      width: '100%', 
                      height: 10, 
                      backgroundColor: darkMode ? '#374151' : '#e5e7eb',
                      borderRadius: 5,
                      overflow: 'hidden'
                    }}>
                      <div 
                        style={{ 
                          width: `${(currentQuestionIndex / totalQuestions) * 100}%`,
                          height: '100%',
                          backgroundColor: '#1890ff',
                          transition: 'width 0.3s ease'
                        }}
                      />
                    </div>
                  </div>
                  
                  <Divider style={{ borderColor: themeStyles.borderColor }} />
                  
                  <div>
                    <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                      面试问题:
                    </Text>
                    <Card 
                      style={{ 
                        backgroundColor: darkMode ? '#111827' : '#f9f9f9',
                        borderColor: themeStyles.borderColor
                      }}
                    >
                      <Text style={{ color: themeStyles.textColor, fontSize: '16px' }}>
                        {interviewQuestion || '点击"开始面试"获取第一个问题'}
                      </Text>
                    </Card>
                  </div>
                  
                  <div>
                    <Text strong style={{ color: themeStyles.textColor, display: 'block', marginBottom: 8 }}>
                      实时字幕:
                    </Text>
                    <Card 
                      style={{ 
                        backgroundColor: darkMode ? '#111827' : '#f9f9f9',
                        borderColor: themeStyles.borderColor,
                        minHeight: '100px'
                      }}
                    >
                      <Text style={{ color: themeStyles.textColor }}>
                        {transcript || '正在等待您的回答...'}
                      </Text>
                    </Card>
                  </div>
                  
                  <div style={{ textAlign: 'center' }}>
                    <Space size="large">
                      {!isRecording ? (
                        <Button 
                          type="primary" 
                          size="large" 
                          icon={<PlayCircleOutlined />}
                          onClick={handleStartInterview}
                        >
                          开始面试
                        </Button>
                      ) : (
                        <>
                          <Button 
                            type="primary" 
                            size="large" 
                            icon={isPaused ? <PlayCircleOutlined /> : <PauseOutlined />}
                            onClick={handlePauseInterview}
                          >
                            {isPaused ? '继续' : '暂停'}
                          </Button>
                          <Button 
                            type="default"
                            size="large" 
                            onClick={handleNextQuestion}
                          >
                            下一个问题
                          </Button>
                          <Button 
                            danger 
                            size="large" 
                            icon={<StopOutlined />}
                            onClick={handleStopInterview}
                          >
                            结束面试
                          </Button>
                        </>
                      )}
                      <Button 
                        size="large" 
                        icon={<HomeOutlined />}
                        onClick={() => router.push('/interviews')}
                      >
                        返回首页
                      </Button>
                    </Space>
                  </div>
                </Space>
              </Card>
            </div>
          </Space>
        </Card>
      </div>
    </App>
  );
};

export default InterviewSessionPage;