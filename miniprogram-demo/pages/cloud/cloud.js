// cloud.js
Page({
  data: {
    helloResult: '',
    dbResult: ''
  },

  onLoad() {
    console.log('云开发页面加载')
  },

  // 调用 hello 云函数
  callHelloWorld() {
    wx.cloud.callFunction({
      name: 'hello',
      data: {
        name: '小微'
      }
    }).then(res => {
      console.log('云函数返回：', res)
      this.setData({
        helloResult: JSON.stringify(res.result)
      })
      wx.showToast({
        title: '调用成功',
        icon: 'success'
      })
    }).catch(err => {
      console.error('调用失败：', err)
      this.setData({
        helloResult: '错误：' + err.errMsg
      })
      wx.showToast({
        title: '调用失败',
        icon: 'none'
      })
    })
  },

  // 添加数据到数据库
  addData() {
    const db = wx.cloud.database()
    db.collection('test').add({
      data: {
        timestamp: new Date(),
        content: '测试数据',
        user: '测试用户'
      }
    }).then(res => {
      console.log('添加成功：', res)
      this.setData({
        dbResult: '添加成功，ID：' + res._id
      })
      wx.showToast({
        title: '添加成功',
        icon: 'success'
      })
    }).catch(err => {
      console.error('添加失败：', err)
      this.setData({
        dbResult: '错误：' + err.errMsg
      })
      wx.showToast({
        title: '添加失败',
        icon: 'none'
      })
    })
  },

  // 查询数据库数据
  getData() {
    const db = wx.cloud.database()
    db.collection('test').get().then(res => {
      console.log('查询成功：', res)
      this.setData({
        dbResult: '查询到 ' + res.data.length + ' 条数据'
      })
      wx.showToast({
        title: '查询成功',
        icon: 'success'
      })
    }).catch(err => {
      console.error('查询失败：', err)
      this.setData({
        dbResult: '错误：' + err.errMsg
      })
      wx.showToast({
        title: '查询失败',
        icon: 'none'
      })
    })
  }
})
