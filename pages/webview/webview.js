// pages/webview/webview.js
Page({
  data: {
    url: ''
  },

  onLoad(options) {
    if (options.url) {
      this.setData({
        url: decodeURIComponent(options.url)
      })
    }
  },

  handleMessage(e) {
    console.log('收到消息:', e.detail.data)
  }
})
