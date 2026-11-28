# 星河工具盒HMOS XHTBHMOS

「星河工具盒」微信小程序源码仓库。

## 简介

星河工具盒是一款微信小程序，提供工具合集与配套的 HarmonyOS 应用下载引导：

- **首页**（`pages/index`）：应用介绍与下载入口，一键复制华为应用市场下载链接（[星河工具盒 App](https://appgallery.huawei.com/app/detail?id=yylx.hny.qwq)）
- **内嵌网页**（`pages/webview`）：小程序内 web-view 页面
- **日志页**（`pages/logs`）：启动日志展示（模板示例）

小程序入口：#小程序://星河工具盒/0YzunOADEuwVWbk

## 技术栈

- 微信小程序原生框架（页面使用 `glass-easel` 组件框架）
- 多语言名称配置（`i18n/`）：iOS / Android / 通用（星河工具盒HMOS）

## 目录结构

```
├── app.js                  # 小程序入口逻辑
├── app.json                # 全局配置
├── app.wxss                # 全局样式
├── pages/
│   ├── index/              # 首页（下载引导、分享）
│   ├── webview/            # 内嵌网页页
│   └── logs/               # 日志页
├── i18n/                   # 多语言名称资源
├── images/                 # 图片资源
├── utils/                  # 工具函数
└── miniapp/                # 小程序快照相关资源
```

## 快速开始

1. 克隆本仓库：

   ```bash
   git clone https://gitee.com/hnyqwq/XHTBHMOS.git
   ```

2. 使用[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)导入项目根目录。

3. 编译预览即可运行。

## 相关链接

- 小程序：#小程序://星河工具盒/0YzunOADEuwVWbk
- HarmonyOS 应用：https://appgallery.huawei.com/app/detail?id=yylx.hny.qwq
- 代码仓库：https://gitee.com/hnyqwq/XHTBHMOS

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。
