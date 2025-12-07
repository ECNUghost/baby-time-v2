import React, { useState, useEffect } from 'react';
import FeedRecord from './components/FeedRecord';
import FeedHistory from './components/FeedHistory';
import './App.css';

function App() {
  // 喝奶记录列表，每个记录包含id、time和amount属性
  const [records, setRecords] = useState([]);

  // 从localStorage加载数据
  useEffect(() => {
    const savedRecords = localStorage.getItem('feedRecords');
    if (savedRecords) {
      // 将字符串转换为对象数组，并确保时间是Date对象
      const parsedRecords = JSON.parse(savedRecords).map(record => ({
        ...record,
        time: new Date(record.time)
      }));
      setRecords(parsedRecords);
    }
  }, []);

  // 保存数据到localStorage
  useEffect(() => {
    localStorage.setItem('feedRecords', JSON.stringify(records));
  }, [records]);

  /**
   * 添加新的喝奶记录
   * @param {Object} newRecord - 新记录对象
   */
  const handleAddRecord = (newRecord) => {
    // 创建新记录，添加唯一id
    const recordWithId = {
      id: Date.now(), // 使用时间戳作为唯一id
      ...newRecord
    };
    // 添加到记录列表开头
    setRecords([recordWithId, ...records]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>宝宝喝奶记录</h1>
      </header>
      <main className="app-main">
        <FeedRecord onRecord={handleAddRecord} />
        <FeedHistory records={records} />
      </main>
    </div>
  );
}

export default App;
