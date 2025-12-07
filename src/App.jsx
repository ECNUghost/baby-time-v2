import React, { useState, useEffect } from 'react';
import FeedRecord from './components/FeedRecord';
import FeedHistory from './components/FeedHistory';
import { db, ref, set, get, onValue, push, remove } from './firebase';
import './App.css';

function App() {
  // 喝奶记录列表，每个记录包含id、time和amount属性
  const [records, setRecords] = useState([]);

  // 从Firebase Realtime Database加载数据（使用实时监听）
  useEffect(() => {
    console.log('=== 开始从Firebase Realtime Database加载数据 ===');
    
    try {
      // 检查Firebase连接
      console.log('Firebase实例:', db);
      
      // 创建数据库引用
      const recordsRef = ref(db, 'feedRecords');
      console.log('数据库引用:', recordsRef);
      
      // 设置实时监听
      const unsubscribe = onValue(recordsRef, (snapshot) => {
        console.log('查询快照:', snapshot);
        console.log('快照存在:', snapshot.exists());
        
        const recordsList = [];
        if (snapshot.exists()) {
          console.log('快照数据:', snapshot.val());
          
          // 将Realtime Database数据转换为记录对象数组
          const data = snapshot.val();
          for (const key in data) {
            if (data.hasOwnProperty(key)) {
              console.log('记录键:', key);
              console.log('记录数据:', data[key]);
              
              recordsList.push({
                id: key, // 使用Realtime Database的键作为记录ID
                ...data[key]
              });
            }
          }
          
          // 按时间倒序排列
          recordsList.sort((a, b) => new Date(b.time) - new Date(a.time));
        } else {
          console.log('没有找到记录数据');
        }
        
        console.log('从Firebase获取到的记录:', recordsList);
        setRecords(recordsList);
        console.log('=== 从Firebase加载数据完成 ===');
      }, (error) => {
        console.error('=== 从Firebase加载数据失败 ===', error);
        console.error('错误代码:', error.code);
        console.error('错误消息:', error.message);
        alert('加载数据失败，请检查网络连接或Firebase配置');
      });
      
      // 组件卸载时取消监听
      return () => {
        console.log('取消Firebase监听');
        unsubscribe();
      };
    } catch (error) {
      console.error('=== 设置Firebase监听失败 ===', error);
      alert('设置数据监听失败，请检查Firebase配置');
    }
  }, []);



  /**
   * 删除喝奶记录
   * @param {string} recordId - 要删除的记录ID
   */
  const handleDeleteRecord = async (recordId) => {
    console.log('=== 开始删除记录 ===');
    console.log('要删除的记录ID:', recordId);
    
    if (!recordId) {
      console.error('记录ID不能为空');
      alert('删除失败：记录ID无效');
      return;
    }
    
    try {
      // 确认删除操作
      if (!window.confirm('确定要删除这条记录吗？')) {
        console.log('用户取消了删除操作');
        return;
      }
      
      // 创建要删除的记录引用
      const recordRef = ref(db, `feedRecords/${recordId}`);
      console.log('要删除的记录引用:', recordRef);
      
      // 执行删除操作
      await remove(recordRef);
      console.log('记录已成功删除:', recordId);
      console.log('=== 删除记录结束 ===');
      
      // 不需要手动更新状态，因为Realtime Database的实时监听会自动更新
    } catch (error) {
      console.error('=== 删除记录失败 ===', error);
      console.error('错误代码:', error.code);
      console.error('错误消息:', error.message);
      console.error('错误堆栈:', error.stack);
      alert('删除记录失败，请检查网络连接或Firebase配置');
    }
  };

  /**
   * 添加新的喝奶记录
   * @param {Object} newRecord - 新记录对象
   */
  const handleAddRecord = async (newRecord) => {
    console.log('=== 开始添加新记录 ===');
    console.log('参数newRecord:', newRecord);
    
    try {
      // 验证新记录
      if (!newRecord || !newRecord.time) {
        throw new Error('无效的记录数据');
      }
      
      // 创建新记录
      const recordToSave = {
        time: newRecord.time.toISOString(), // 存储时间字符串
        amount: newRecord.amount
      };
      
      console.log('保存到Firebase Realtime Database的记录:', recordToSave);
      
      // 保存到Firebase Realtime Database
      const recordsRef = ref(db, 'feedRecords');
      const newRecordRef = push(recordsRef);
      console.log('新记录引用:', newRecordRef);
      console.log('新记录键:', newRecordRef.key);
      
      await set(newRecordRef, recordToSave);
      console.log('记录已成功保存到Firebase Realtime Database，键:', newRecordRef.key);
      console.log('=== 添加新记录结束 ===');
      
      // 不需要手动更新状态，因为Realtime Database的实时监听会自动更新
    } catch (error) {
      console.error('=== 添加新记录失败 ===', error);
      console.error('错误代码:', error.code);
      console.error('错误消息:', error.message);
      console.error('错误堆栈:', error.stack);
      alert('保存记录失败，请检查网络连接或Firebase配置');
    }
  };

  // 由于使用了Firestore的实时监听，不需要手动保存数据
  // 新记录通过addDoc直接保存到Firestore，现有记录会通过监听自动更新

  return (
    <div className="app">
      <header className="app-header">
        <h1>宝宝喝奶记录</h1>
      </header>
      <main className="app-main">
        <FeedRecord onRecord={handleAddRecord} lastRecord={records.length > 0 ? records[0] : null} />
        <FeedHistory records={records} onDelete={handleDeleteRecord} />
      </main>
    </div>
  );
}

export default App;
