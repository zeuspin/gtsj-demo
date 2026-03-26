// index.js
const app = getApp()

Page({
  data: {
    motto: 'Hello World',
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    cloudResult: ''
  },

  onLoad() {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
    } else if (this.data.canIUse) {
      app.userInfoReadyCallback = res => {
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    } else {
      wx.getUserInfo({
        success: res => {
          app.globalData.userInfo = res.userInfo
          this.setData({
            userInfo: res.userInfo,
            hasUserInfo: true
          })
        }
      })
    }
  },

  getUserInfo(e) {
    console.log(e)
    app.globalData.userInfo = e.detail.userInfo
    this.setData({
      userInfo: e.detail.userInfo,
      hasUserInfo: true
    })
  },

  // 测试云函数
  testCloudFunction() {
    wx.cloud.callFunction({
      name: 'hello',
      data: {
        name: '小微'
      }
    }).then(res => {
      console.log('云函数返回结果：', res)
      wx.showToast({
        title: '云函数调用成功',
        icon: 'success'
      })
    }).catch(err => {
      console.error('云函数调用失败：', err)
      wx.showToast({
        title: '云函数调用失败',
        icon: 'none'
      })
    })
  },

  // 测试数据库
  testDatabase() {
    const db = wx.cloud.database()
    db.collection('test').add({
      data: {
        timestamp: new Date(),
        user: '测试用户'
      }
    }).then(res => {
      console.log('数据库添加成功：', res)
      wx.showToast({
        title: '数据库操作成功',
        icon: 'success'
      })
    }).catch(err => {
      console.error('数据库操作失败：', err)
      wx.showToast({
        title: '数据库操作失败',
        icon: 'none'
      })
    })
  }
})
