import React from 'react';
import { useInterviewStore } from '../store/interviewStore';

const InterviewAnalyzer: React.FC = () => {
  const { analysisResult, loading, error } = useInterviewStore();
  
  return (
    <div className="interview-analyzer">
      {loading && <div className="loading">分析中，请稍候...</div>}
      {error && <div className="error">{error}</div>}
      
      {!loading && !error && (
        <>
          <div className="score-card">
            <h3>综合评分: {analysisResult.overallScore}/100</h3>
          </div>
          <div className="analysis-details">
            <section>
              <h4>内容分析</h4>
              <ul>
                {analysisResult.contentAnalysis?.map((item, index) => (
                  <li key={index}>
                    {item.criteria}: {item.score}
                    <div className="score-bar">
                      <div style={{ width: `${item.score}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            
            <section>
              <h4>表达分析</h4>
              <ul>
                {analysisResult.expressionAnalysis?.map((item, index) => (
                  <li key={index}>{item.criteria}: {item.score}</li>
                ))}
              </ul>
            </section>

            {/* 修改：增加可选链判断并添加默认空数组 */}
            {analysisResult.visualAnalysis?.length > 0 && (
              <section>
                <h4>视觉分析</h4>
                <ul>
                  {analysisResult.visualAnalysis.map((item, index) => (
                    <li key={index}>{item.criteria}: {item.score}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </>
      )}
    </div>
  );
};