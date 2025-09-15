import { useGlobalStore } from '@/store';

const InterviewControls: React.FC = () => {
  const { interview } = useGlobalStore();
  
  const handleStartRecording = () => {
    interview.updateRecordingStatus('recording');
  };

  const handleStopRecording = () => {
    interview.updateRecordingStatus('completed');
  };

  return (
    <div className="controls">
      {interview.recordingStatus === 'inactive' ? (
        <button onClick={handleStartRecording}>
          开始录制
        </button>
      ) : (
        <button onClick={handleStopRecording}>
          停止录制
        </button>
      )}
    </div>
  );
};

export default InterviewControls;