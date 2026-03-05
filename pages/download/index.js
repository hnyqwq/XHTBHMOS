Page({
  data: {
    downloadUrl: 'https://appgallery.huawei.com/app/detail?id=yylx.hny.qwq'
  },

  onLoad() {
    
  },

  handleDownload() {
    const url = this.data.downloadUrl
    
    wx.setClipboardData({
      data: url,
      success: () => {
        wx.showModal({
          title: '提示',
          content: '链接已复制到剪贴板，请在浏览器中打开下载',
          showCancel: false,
          confirmText: '我知道了'
        })
      },
      fail: () => {
        wx.showToast({
          title: '复制失败',
          icon: 'none',
          duration: 2000
        })
      }
    })
  },

  onShareAppMessage() {
    return {
      title: '星河工具盒 - 鸿蒙开发必备工具',
      path: '/pages/download/index',
      imageUrl: '/images/share-icon.png'
    }
  },

  onShareTimeline() {
    return {
      title: '星河工具盒 - 鸿蒙开发必备工具',
      imageUrl: '/images/share-icon.png'
    }
  }
})
