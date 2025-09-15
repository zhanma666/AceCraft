// 录制控制工具函数
export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

// 控制点击处理器
export const handleControlClick = (
  action: string,
  handlers: {
    setCountdown: (countdown: number | null) => void;
    startRecording: () => void;
    pauseRecording: () => void;
    resumeRecording: () => void;
    stopRecording: () => void;
    onNextQuestion: () => void;
    onFinish: () => void;
    onToggleCamera: () => void;
    onToggleMicrophone: () => void;
  }
) => {
  switch (action) {
    case 'start':
      handlers.startRecording();
      break;
    case 'pause':
      handlers.pauseRecording();
      break;
    case 'resume':
      handlers.resumeRecording();
      break;
    case 'stop':
      handlers.stopRecording();
      break;
    case 'next':
      handlers.onNextQuestion();
      break;
    case 'finish':
      handlers.onFinish();
      break;
    case 'camera':
      handlers.onToggleCamera();
      break;
    case 'mic':
      handlers.onToggleMicrophone();
      break;
  }
};