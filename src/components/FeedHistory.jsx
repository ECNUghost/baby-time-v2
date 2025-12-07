import React from 'react';

/**
 * 按日期分组记录
 * @param {Array} records - 记录数组
 * @returns {Object} 按日期分组的记录对象，键为日期字符串(YYYY-MM-DD)，值为该日期的记录数组
 */
const groupRecordsByDate = (records) => {
  return records.reduce((groups, record) => {
    const date = new Date(record.time);
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    if (!groups[dateStr]) {
      groups[dateStr] = [];
    }
    groups[dateStr].push(record);
    return groups;
  }, {});
};

/**
 * 计算每日统计信息
 * @param {Array} records - 单日记录数组
 * @returns {Object} 包含次数和总量的统计对象
 */
const calculateDailyStats = (records) => {
  const count = records.length;
  const totalAmount = records.reduce((sum, record) => {
    return sum + (record.amount || 0);
  }, 0);
  return { count, totalAmount };
};

/**
 * 格式化日期显示
 * @param {string} dateStr - 日期字符串(YYYY-MM-DD)
 * @returns {string} 格式化后的日期字符串
 */
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  // 检查是否是今天
  if (date.toDateString() === today.toDateString()) {
    return '今天';
  }
  // 检查是否是昨天
  if (date.toDateString() === yesterday.toDateString()) {
    return '昨天';
  }
  // 其他日期格式化为：X月X日 星期X
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  return `${date.getMonth() + 1}月${date.getDate()}日 星期${weekDays[date.getDay()]}`;
};

/**
 * 历史喝奶记录组件
 * @param {Object} props - 组件属性
 * @param {Array} props.records - 喝奶记录数组
 * @param {Function} props.onDelete - 删除记录的回调函数
 */
const FeedHistory = ({ records, onDelete }) => {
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

  // 按日期分组记录
  const recordsByDate = groupRecordsByDate(records);
  // 获取所有日期并按降序排序
  const sortedDates = Object.keys(recordsByDate).sort((a, b) => new Date(b) - new Date(a));

  return (
    <div className="feed-history">
      <h2>历史记录</h2>
      {sortedDates.map((dateStr) => {
        const dayRecords = recordsByDate[dateStr];
        const stats = calculateDailyStats(dayRecords);
        
        return (
          <div key={dateStr} className="date-group">
            <div className="date-header">
              <div className="date-title">{formatDate(dateStr)} ({dateStr})</div>
              <div className="date-stats">
                <span className="stat-item">次数：{stats.count}次</span>
                <span className="stat-item">总量：{stats.totalAmount}ml</span>
              </div>
            </div>
            <div className="day-records-list">
              {dayRecords.map((record, index) => (
                <div key={record.id} className="record-item">
                  <div className="record-time">{formatTime(new Date(record.time))}</div>
                  {record.amount && <div className="record-amount">{record.amount} ml</div>}
                  {index < dayRecords.length - 1 && (
                    <div className="record-interval">
                      间隔：{calculateInterval(new Date(record.time), new Date(dayRecords[index + 1].time))}
                    </div>
                  )}
                  <button 
                    className="delete-button"
                    onClick={() => onDelete(record.id)}
                    title="删除记录"
                  >
                    删除
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FeedHistory;