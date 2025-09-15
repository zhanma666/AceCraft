import { useState } from 'react';

export default function SpeedReadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    try {
      // 模拟上传逻辑，实际应调用API
      await new Promise(resolve => setTimeout(resolve, 2000));
      // 处理上传成功逻辑
    } catch (error) {
      console.error('上传失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>文献速读</h1>
      <p>上传文档，AI帮您快速提取要点和生成摘要</p>

      <div className="upload-container">
        <input
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          id="file-upload"
        />
        <label htmlFor="file-upload" className="upload-label">
          {file ? file.name : '点击上传文档'}
        </label>
        {file && (
          <div className="file-info">
            <span>已选文件: {file.name}</span>
            <button onClick={() => setFile(null)}>
              清除
            </button>
          </div>
        )}
      </div>

      <button onClick={handleSubmit} disabled={!file || loading}>
        {loading ? '处理中...' : '开始分析'}
      </button>
    </div>
  );
}
