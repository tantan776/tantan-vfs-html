# tantan-vfs-html

VFS 管理后台页面原型，基于原始界面截图搭建，使用原生 HTML、CSS 和 JavaScript，无需构建工具。

## 页面

- `index.html`：系统管理首页
- `applications.html`：应用管理 / 定制应用
- `vfs.html`：VFS 应用模块列表
- `bank-designer.html`：银行管理表单设计器
- `business-model.html`：业务模型列表
- `front.html`：业务前台（审批流程测试）
- `approval-center.html`：审批中心及办理弹窗
- `approval-matrix.html`：审批矩阵

## 本地预览

直接打开 `index.html`，通过页面左侧导航、应用卡片和模块名称切换页面。

## 说明

当前为静态交互原型。字段添加、分栏添加、标签切换和预览等交互在浏览器本地运行；尚未连接 VFS 后端、账号体系或真实数据接口。

## 目录

- `assets/css/style.css`：公共样式
- `assets/js/app.js`：页面交互
- `assets/css/vfs-shell.css`：2026-12-21 新版 PC 公共布局与样式
- `assets/js/vfs-shell.js`：管理后台和业务前台公共导航

## 发布

仓库启用 GitHub Pages 后，可将站点根目录设置为 `/(root)` 发布。


2026-12-21：更新顶部与侧栏导航、定制应用和业务模型页面；新增业务前台和审批中心静态交互原型。所有办理操作使用浏览器演示数据，不连接真实审批服务。保留银行管理设计器及审批矩阵。
