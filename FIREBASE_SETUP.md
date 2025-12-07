# Firebase 项目创建指南

## 1. 创建 Firebase 项目

1. 访问 [Firebase 控制台](https://console.firebase.google.com/)
2. 点击"添加项目"按钮
3. 输入项目名称（如：baby-time-app）
4. 选择您的国家/地区
5. 点击"创建项目"

## 2. 配置 Firestore 数据库

1. 在项目概览页面，点击"构建" > "Firestore 数据库"
2. 点击"创建数据库"按钮
3. 选择"生产模式"或"测试模式"（测试模式更简单，用于开发）
4. 选择数据库位置（建议选择离您最近的位置）
5. 点击"启用"

## 3. 获取 Firebase 配置信息

1. 在项目概览页面，点击"项目设置"（齿轮图标）
2. 滚动到"您的应用"部分
3. 点击"添加应用" > "Web"图标
4. 输入应用昵称（如：baby-time-web）
5. 点击"注册应用"
6. 复制配置对象（包含 apiKey、authDomain 等字段）

## 4. 替换配置文件

将获取到的配置信息替换到 `src/firebase.js` 文件中的相应字段。

## 5. 配置安全规则（仅测试模式）

在 Firestore 控制台的"规则"标签页中，设置以下规则：

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**注意**：这是测试规则，允许任何人读写您的数据库。生产环境请配置更严格的安全规则。
