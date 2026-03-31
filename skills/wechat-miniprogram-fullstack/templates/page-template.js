# 页面模板

## 使用方法

1. 复制此文件到目标页面目录
2. 重命名为 `你的页面名.js`
3. 根据需要修改逻辑

---

Page({
  /**
   * 页面的初始数据
   */
  data: {
    title: '页面标题',
    list: [],
    loading: false,
    error: null
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('页面加载', options);
    this.loadData();
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    console.log('页面初次渲染完成');
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    console.log('页面显示');
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
    console.log('页面隐藏');
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    console.log('页面卸载');
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    console.log('下拉刷新');
    this.loadData().then(() => {
      wx.stopPullDownRefresh();
    });
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    console.log('上拉触底');
    this.loadMore();
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: this.data.title,
      path: '/pages/your-page/your-page'
    };
  },

  /**
   * 加载数据
   */
  loadData() {
    if (this.data.loading) return Promise.reject('正在加载中');

    this.setData({ loading: true, error: null });

    return new Promise((resolve, reject) => {
      // 模拟网络请求
      setTimeout(() => {
        this.setData({
          list: [
            { id: 1, title: '项目 1' },
            { id: 2, title: '项目 2' },
            { id: 3, title: '项目 3' }
          ],
          loading: false
        });

        resolve();
      }, 1000);
    });
  },

  /**
   * 加载更多
   */
  loadMore() {
    if (this.data.loading) return;

    const newList = [
      { id: this.data.list.length + 1, title: `项目 ${this.data.list.length + 1}` }
    ];

    this.setData({
      list: [...this.data.list, ...newList]
    });
  },

  /**
   * 点击事件处理
   */
  handleTap(e) {
    const { item } = e.currentTarget.dataset;
    console.log('点击项目', item);

    wx.navigateTo({
      url: `/pages/detail/detail?id=${item.id}`
    });
  },

  /**
   * 表单提交
   */
  handleSubmit(e) {
    const formData = e.detail.value;
    console.log('表单数据', formData);

    // 验证
    if (!formData.name) {
      wx.showToast({
        title: '请输入名称',
        icon: 'none'
      });
      return;
    }

    // 提交
    this.submitForm(formData);
  },

  /**
   * 提交表单
   */
  submitForm(formData) {
    wx.showLoading({
      title: '提交中...',
      mask: true
    });

    // 模拟提交
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '提交成功',
        icon: 'success'
      });
    }, 1500);
  },

  /**
   * 显示错误
   */
  showError(message) {
    this.setData({ error: message });
    wx.showToast({
      title: message,
      icon: 'none'
    });
  }
});
