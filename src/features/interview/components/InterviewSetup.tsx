import React from 'react';
import { useInterviewStore } from '../store/interviewStore';

const InterviewSetup: React.FC = () => {
  const { examType, position, difficulty, duration, updateSettings } = useInterviewStore();
  
  return (
    <div className="interview-setup">
      <div className="settings-section">
        <label>
          考试类型:
          <select 
            value={examType}
            onChange={(e) => updateSettings({ examType: e.target.value as 'technical' | 'behavioral' })}
          >
            <option value="technical">技术面试</option>
            <option value="behavioral">行为面试</option>
          </select>
        </label>
      </div>
    </div>
  );
};