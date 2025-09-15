import React from 'react';

interface CountdownDisplayProps {
  countdown: number;
  size?: 'large' | 'medium' | 'small';
}

const CountdownDisplay: React.FC<CountdownDisplayProps> = ({ 
  countdown, 
  size = 'large' 
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'large':
        return { fontSize: 72, height: 400 };
      case 'medium':
        return { fontSize: 48, height: 200 };
      case 'small':
        return { fontSize: 24, height: 100 };
      default:
        return { fontSize: 72, height: 400 };
    }
  };

  const styles = getSizeStyles();

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: styles.height,
      fontSize: styles.fontSize,
      fontWeight: 'bold',
      color: '#1890ff'
    }}>
      {countdown}
    </div>
  );
};

export default CountdownDisplay;