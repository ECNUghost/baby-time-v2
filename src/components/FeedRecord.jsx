import React, { useState } from 'react';

/**
 * 喝奶时间记录组件
 * @param {Object} props - 组件属性
 * @param {function} props.onRecord - 记录提交时的回调函数
 */
const FeedRecord = ({ onRecord }) => {
  // 当前选择的时间
  const [currentTime, setCurrentTime] = useState(new Date().toISOString().slice(0, 16));
  // 输入的奶量（可选）
  const [amount, setAmount] = useState('');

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
    setCurrentTime(new Date().toISOString().slice(0, 16));
    setAmount('');
  };

  return (
    <div className="feed-record">
      <h2>记录喝奶时间</h2>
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