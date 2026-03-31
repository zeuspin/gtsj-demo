# 组件模板

## 使用方法

1. 复制此文件到目标组件目录
2. 重命名为 `你的组件名.js`
3. 根据需要修改逻辑

---

Component({
  /**
   * 组件的属性列表
   */
  properties: {
    // 组件标题
    title: {
      type: String,
      value: '默认标题'
    },

    // 是否禁用
    disabled: {
      type: Boolean,
      value: false
    },

    // 自定义数据
    data: {
      type: Object,
      value: null,
      observer(newVal) {
        if (newVal) {
          this.onDataChange(newVal);
        }
      }
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    localCount: 0,
    isLoading: false
  },

  /**
   * 组件生命周期
   */
  lifetimes: {
    attached() {
      console.log('组件挂载');
      this.init();
    },

    detached() {
      console.log('组件卸载');
    }
  },

  /**
   * 组件数据监听
   */
  observers: {
    'localCount': function(count) {
      console.log('计数变化:', count);
    }
  },

  /**
   * 组件方法列表
   */
  methods: {
    /**
     * 初始化组件
     */
    init() {
      console.log('初始化组件', this.properties.title);
    },

    /**
     * 数据变化回调
     */
    onDataChange(newData) {
      console.log('数据变化', newData);
    },

    /**
     * 点击事件
     */
    handleTap() {
      if (this.properties.disabled) {
        this.triggerEvent('disabledclick');
        return;
      }

      this.setData({
        localCount: this.data.localCount + 1
      });

      // 触发自定义事件
      this.triggerEvent('click', {
        count: this.data.localCount + 1
      });
    },

    /**
     * 重置计数
     */
    reset() {
      this.setData({
        localCount: 0
      });
    },

    /**
     * 异步操作示例
     */
    async fetchData() {
      if (this.data.isLoading) return;

      this.setData({ isLoading: true });

      try {
        // 模拟网络请求
        await new Promise(resolve => setTimeout(resolve, 1500));

        this.triggerEvent('success', {
          data: { result: 'success' }
        });
      } catch (error) {
        this.triggerEvent('error', {
          error: error.message
        });
      } finally {
        this.setData({ isLoading: false });
      }
    },

    /**
     * 公共方法：暴露给父组件调用
     */
    publicMethod() {
      console.log('调用公共方法');
      return '来自组件的返回值';
    }
  },

  /**
   * 组件所在页面的生命周期
   */
  pageLifetimes: {
    show() {
      console.log('组件所在页面显示');
    },

    hide() {
      console.log('组件所在页面隐藏');
    }
  }
});
