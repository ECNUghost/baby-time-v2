import React, { useState, useEffect } from 'react';

/**
 * 计算两个时间之间的间隔
 * @param {Date} prevTime - 上一次时间
 * @param {Date} currTime - 当前时间
 * @returns {string} 格式化的时间间隔字符串
 */
const calculateInterval = (prevTime, currTime) => {
  if (!prevTime || !currTime) return '';
  
  const diffMs = Math.abs(currTime - prevTime);
  const diffMins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMins / 60);
  const minutes = diffMins % 60;
  
  if (hours === 0) {
    return `${minutes}分钟`;
  } else {
    return `${hours}小时${minutes}分钟`;
  }
};

/**
 * 喝奶时间记录组件
 * @param {Object} props - 组件属性
 * @param {function} props.onRecord - 记录提交时的回调函数
 * @param {Object|null} props.lastRecord - 上一次记录
 */
const FeedRecord = ({ onRecord, lastRecord }) => {
  // 当前选择的时间
  // 获取当前本地时间并格式化为YYYY-MM-DDTHH:mm格式
  const getLocalDateTimeString = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };
  
  const [currentTime, setCurrentTime] = useState(getLocalDateTimeString());
  // 输入的奶量（可选）
  const [amount, setAmount] = useState('150');
  // 距离上一次喝奶的时间
  const [timeSinceLast, setTimeSinceLast] = useState('');

  // 计算距离上一次喝奶的时间
  useEffect(() => {
    if (lastRecord) {
      // 设置定时器，每秒更新一次时间差
      const timer = setInterval(() => {
        const lastTime = new Date(lastRecord.time);
        const now = new Date();
        setTimeSinceLast(calculateInterval(lastTime, now));
      }, 1000);

      // 清理定时器
      return () => clearInterval(timer);
    } else {
      setTimeSinceLast('');
    }
  }, [lastRecord]);

  /**
   * 处理表单提交
   * @param {Event} e - 表单提交事件
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    // 调用父组件传递的回调函数，传递记录数据
    onRecord({
      time: new Date(currentTime),
      amount: amount ? parseInt(amount) : null
    });
    // 重置表单
    setCurrentTime(getLocalDateTimeString());
    setAmount('');
  };

  return (
    <div className="feed-record">
      <h2>记录喝奶时间</h2>
      {timeSinceLast && (
        <div className="last-feed-reminder">
          距离上一次喝奶：{timeSinceLast}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="time">时间：</label>
          <input
            type="datetime-local"
            id="time"
            value={currentTime}
            onChange={(e) => setCurrentTime(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="amount">奶量（ml，可选）：</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            placeholder="例如：120"
          />
        </div>
        <button type="submit" className="submit-btn">记录</button>
      </form>
    </div>
  );
};

export default FeedRecord;