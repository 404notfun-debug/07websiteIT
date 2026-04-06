const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 模拟数据库 - 存储申请数据
let applications = [];

// API路由

// 获取所有申请
app.get('/api/applications', (req, res) => {
  res.json({
    success: true,
    data: applications
  });
});

// 获取单个申请详情
app.get('/api/applications/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const application = applications.find(app => app.id === id);
  
  if (!application) {
    return res.status(404).json({
      success: false,
      message: '申请不存在'
    });
  }
  
  res.json({
    success: true,
    data: application
  });
});

// 审核通过申请
app.put('/api/applications/:id/approve', (req, res) => {
  const id = parseInt(req.params.id);
  const application = applications.find(app => app.id === id);
  
  if (!application) {
    return res.status(404).json({
      success: false,
      message: '申请不存在'
    });
  }
  
  application.status = 'approved';
  application.approveTime = new Date().toISOString().replace('T', ' ').substring(0, 19);
  
  res.json({
    success: true,
    message: '审核通过',
    data: application
  });
});

// 拒绝申请
app.put('/api/applications/:id/reject', (req, res) => {
  const id = parseInt(req.params.id);
  const application = applications.find(app => app.id === id);
  
  if (!application) {
    return res.status(404).json({
      success: false,
      message: '申请不存在'
    });
  }
  
  application.status = 'rejected';
  application.rejectTime = new Date().toISOString().replace('T', ' ').substring(0, 19);
  
  res.json({
    success: true,
    message: '已拒绝申请',
    data: application
  });
});

// 获取统计数据
app.get('/api/statistics', (req, res) => {
  const total = applications.length;
  const pending = applications.filter(app => app.status === 'pending').length;
  const approved = applications.filter(app => app.status === 'approved').length;
  const rejected = applications.filter(app => app.status === 'rejected').length;
  
  res.json({
    success: true,
    data: {
      total,
      pending,
      approved,
      rejected
    }
  });
});

// 学生端API - 提交新申请
app.post('/api/applications', (req, res) => {
  const { studentName, className, websiteUrl, description } = req.body;
  
  if (!studentName || !className || !websiteUrl || !description) {
    return res.status(400).json({
      success: false,
      message: '请填写完整信息'
    });
  }
  
  const newApplication = {
    id: applications.length + 1,
    studentName,
    className,
    websiteUrl,
    description,
    status: 'pending',
    submitTime: new Date().toISOString().replace('T', ' ').substring(0, 19)
  };
  
  applications.push(newApplication);
  
  res.status(201).json({
    success: true,
    message: '申请提交成功',
    data: newApplication
  });
});

// IT端API - 添加网站（直接添加，不需要审核）
app.post('/api/websites', (req, res) => {
  const { studentName, className, websiteUrl, description } = req.body;
  
  if (!studentName || !className || !websiteUrl || !description) {
    return res.status(400).json({
      success: false,
      message: '请填写完整信息'
    });
  }
  
  const newWebsite = {
    id: applications.length + 1,
    studentName,
    className,
    websiteUrl,
    description,
    status: 'approved',
    submitTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    approveTime: new Date().toISOString().replace('T', ' ').substring(0, 19)
  };
  
  applications.push(newWebsite);
  
  res.status(201).json({
    success: true,
    message: '网站添加成功',
    data: newWebsite
  });
});

// IT端API - 删除网站
app.delete('/api/websites/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = applications.findIndex(app => app.id === id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: '网站不存在'
    });
  }
  
  applications.splice(index, 1);
  
  res.json({
    success: true,
    message: '网站删除成功'
  });
});

// 获取所有已通过的网站
app.get('/api/websites', (req, res) => {
  const approvedWebsites = applications.filter(app => app.status === 'approved');
  res.json({
    success: true,
    data: approvedWebsites
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`API文档:`);
  console.log(`  GET    /api/applications          - 获取所有申请`);
  console.log(`  GET    /api/applications/:id      - 获取单个申请详情`);
  console.log(`  POST   /api/applications          - 提交新申请`);
  console.log(`  PUT    /api/applications/:id/approve - 审核通过`);
  console.log(`  PUT    /api/applications/:id/reject  - 拒绝申请`);
  console.log(`  GET    /api/statistics            - 获取统计数据`);
});