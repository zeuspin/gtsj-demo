// app.js
App({
  onLaunch() {
    // 初始化云开发环境
    if (wx.cloud) {
      wx.cloud.init({
        env: 'your-env-id', // ⚠️ 需要替换为你的云开发环境ID
        traceUser: true,
      });
      console.log('✅ 云开发初始化成功');
    } else {
      console.error('❌ 请使用 2.2.3 或以上的基础库以使用云能力');
    }
  },

  globalData: {
    userInfo: null
  }
});
