import { useState } from 'react';
import { Interview } from '../types/interview';

// 模拟面试服务
export class InterviewService {
  // 格式化时间
  static formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  // 开始录制
  static startRecording(
    setMediaRecorder: React.Dispatch<React.SetStateAction<MediaRecorder | null>>,
    mediaStream: MediaStream | null
  ) {
    if (!mediaStream) return;

    const recorder = new MediaRecorder(mediaStream);
    const chunks: Blob[] = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      // 这里可以添加保存视频的逻辑
      console.log('录制完成', blob);
    };

    recorder.start();
    setMediaRecorder(recorder);
  }

  // 暂停录制
  static pauseRecording(mediaRecorder: MediaRecorder | null) {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.pause();
    }
  }

  // 恢复录制
  static resumeRecording(mediaRecorder: MediaRecorder | null) {
    if (mediaRecorder && mediaRecorder.state === 'paused') {
      mediaRecorder.resume();
    }
  }

  // 停止录制
  static stopRecording(mediaRecorder: MediaRecorder | null) {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  }

  // 获取媒体流
  static async getMediaStream(): Promise<MediaStream> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      return stream;
    } catch (error) {
      console.error('获取媒体流失败:', error);
      throw error;
    }
  }

  // 切换摄像头
  static toggleCamera(
    mediaStream: MediaStream | null,
    cameraOn: boolean,
    videoRef: React.RefObject<HTMLVideoElement>
  ) {
    if (mediaStream) {
      const videoTrack = mediaStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !cameraOn;
        
        // 更新视频元素
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      }
    }
    return !cameraOn;
  }

  // 切换麦克风
  static toggleMicrophone(
    mediaStream: MediaStream | null,
    micOn: boolean
  ) {
    if (mediaStream) {
      const audioTrack = mediaStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !micOn;
      }
    }
    return !micOn;
  }
}