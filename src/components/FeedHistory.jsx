import React from 'react';

/**
 * 历史喝奶记录组件
 * @param {Object} props - 组件属性
 * @param {Array} props.records - 喝奶记录数组
 */
const FeedHistory = ({ records }) => {
  /**
   * 格式化时间显示
   * @param {Date} date - 日期对象
   * @returns {string} 格式化后的时间字符串
   */
  const formatTime = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  /**
   * 计算两次喝奶之间的间隔时间
   * @param {Date} current - 当前记录时间
   * @param {Date} previous - 上一条记录时间
   * @returns {string} 格式化后的间隔时间
   */
  const calculateInterval = (current, previous) => {
    if (!previous) return '---';
    
    const currentTime = new Date(current).getTime();
    const previousTime = new Date(previous).getTime();
    const diff = currentTime - previousTime;
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}小时${minutes}分钟`;
  };

  // 如果没有记录，显示提示信息
  if (records.length === 0) {
    return (
      <div className="feed-history">
        <h2>历史记录</h2>
        <p className="no-records">暂无喝奶记录</p>
      </div>
    );
  }

  return (
    <div className="feed-history">
      <h2>历史记录</h2>
      <div className="records-list">
        {records.map((record, index) => (
          <div key={record.id} className="record-item">
            <div className="record-time">{formatTime(record.time)}</div>
            {record.amount && <div className="record-amount">{record.amount} ml</div>}
            {index > 0 && (
              <div className="record-interval">
                间隔：{calculateInterval(record.time, records[index - 1].time)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedHistory;