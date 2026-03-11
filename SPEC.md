# File Preview - 文档预览系统规格文档

## 1. 项目概述

- **项目名称**: File Preview
- **项目类型**: 单页Web应用
- **核心功能**: 展示文档结构树、文档图片预览、文档提取信息展示
- **目标用户**: 需要查看文档内容的用户

## 2. UI/UX 规格

### 2.1 整体布局

- **顶部导航栏**: 高度 64px，固定定位
- **页面主体**: 剩余高度，使用三栏布局
  - 左侧边栏: 宽度 280px，可调整
  - 中间内容区: 自适应宽度
  - 右侧边栏: 宽度 360px，可调整

### 2.2 响应式断点

- Desktop: >= 1200px (三栏布局)
- Tablet: 768px - 1199px (左右两栏，中间隐藏或切换)
- Mobile: < 768px (单栏布局，通过tabs切换)

### 2.3 视觉设计

#### 颜色方案
- 主色: #2563EB (蓝色)
- 背景色: #F8FAFC (浅灰白)
- 卡片背景: #FFFFFF
- 文字主色: #1E293B
- 文字次要: #64748B
- 边框色: #E2E8F0
- 成功色: #10B981
- 警告色: #F59E0B

#### 字体
- 主字体: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- 导航标题: 18px, font-weight: 600
- 树节点: 14px, font-weight: 400
- 表格标题: 13px, font-weight: 600
- 表格内容: 13px, font-weight: 400

#### 间距系统
- 页面内边距: 16px
- 卡片内边距: 16px
- 组件间距: 12px

#### 视觉效果
- 卡片阴影: 0 1px 3px rgba(0,0,0,0.1)
- 圆角: 8px
- 过渡动画: 0.2s ease

### 2.4 组件规格

#### 导航栏
- 左侧: Logo + 标题 "文档预览系统"
- 右侧: 用户头像(可选)
- 背景: #FFFFFF
- 底部边框: 1px solid #E2E8F0

#### 左侧文档树
- 使用 NaiveUI Tree 组件
- 文件夹图标: 文件夹图标 (n-icon: Folder)
- 文档图标: 图片图标 (n-icon: Image)
- 选中状态: 背景 #EFF6FF，文字 #2563EB
- 悬停状态: 背景 #F1F5F9
- 空状态: 展示"暂无文档"提示

#### 中间文档预览区
- 标题: "文档预览"
- 图片列表: 垂直排列
- 图片样式: 宽度 100%，圆角 8px，间距 16px
- 懒加载: 使用 Intersection Observer
- 加载占位: 灰色背景 + 加载动画
- 空状态: 展示"请选择文档"提示
- 滚动加载: 每次加载 10 张

#### 右侧信息表格
- 标题: "提取信息"
- 使用 NaiveUI DataTable 组件
- 列: 序号、行号、数量、金额(不含税)、金额(含税)
- 金额格式: 保留两位小数，千分位分隔
- 空状态: 展示"暂无数据"提示

## 3. 功能规格

### 3.1 核心功能

#### 文档结构树
- 展示层级结构
- 支持展开/折叠
- 点击叶子节点选中文档
- 默认展开第一级

#### 文档预览
- 选中文档后展示对应图片
- 图片懒加载
- 点击图片可放大预览(可选)

#### 信息表格
- 展示选中文档的提取信息
- 序号从1开始
- 行号格式: 阿拉伯数字
- 数量: 整数
- 金额: 保留两位小数

### 3.2 数据结构

#### 文档树节点
```typescript
interface TreeNode {
  key: string
  label: string
  isLeaf: boolean
  children?: TreeNode[]
}
```

#### 文档图片
```typescript
interface DocumentImage {
  id: string
  url: string
  thumbnail?: string
}
```

#### 提取信息
```typescript
interface ExtractionInfo {
  id: number
  lineNumber: number
  quantity: number
  amountWithoutTax: number
  amountWithTax: number
}
```

### 3.3 模拟数据

- 3个文件夹，每个文件夹包含2-4个文档
- 每个文档包含5-20条提取信息
- 图片使用占位图服务

### 3.4 空数据处理

- 文档树空: 显示"暂无文档"
- 图片空: 显示"请选择左侧文档"
- 表格空: 显示"暂无提取信息"

## 4. 技术栈

- Vite + Vue3 + TypeScript
- NaiveUI (UI组件库)
- TailwindCSS (样式)
- Pinia (状态管理)
- Vue Router (路由，可选)
- ESLint (代码规范)

## 5. 验收标准

1. ✅ 页面加载无报错
2. ✅ 导航栏正常显示
3. ✅ 文档树正确展示层级结构
4. ✅ 点击文档节点，中间区域显示图片
5. ✅ 图片懒加载正常工作
6. ✅ 右侧表格正确显示提取信息
7. ✅ 所有空数据情况有友好提示
8. ✅ 布局响应式适配
9. ✅ ESLint 检查通过
