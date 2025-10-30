import axios from 'axios'
import { Message, Loading } from 'element-ui'
import router from '@/router'

// 创建axios实例
const request = axios.create({
  baseURL: process.env.VUE_APP_BASE_API,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 显示加载动画（可通过配置关闭）
    if (config.showLoading !== false) {
      config.loadingInstance = Loading.service({
        lock: true,
        text: '加载中...',
        background: 'rgba(0, 0, 0, 0.1)',
        target: config.loadingTarget || 'body' // 支持指定加载容器
      })
    }

    // 自定义请求头（如需）
    if (config.customHeaders) {
      Object.assign(config.headers, config.customHeaders)
    }

    return config
  },
  error => {
    // 清理加载动画
    if (error.config?.loadingInstance) {
      error.config.loadingInstance.close()
    }
    Message.error(`请求参数错误: ${error.message}`)
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  response => {
    // 清理加载动画
    if (response.config?.loadingInstance) {
      response.config.loadingInstance.close()
    }

    const res = response.data

    // 统一处理业务状态码（根据实际后端规范调整）
    if (res.code !== 200) {
      // 403: 权限不足（如果需要）
      if (res.code === 403) {
        Message.error('没有操作权限')
        router.replace('/403') // 跳转到无权限页面
      } else {
        // 其他业务错误提示
        Message.error(res.msg || '操作失败')
      }
      return Promise.reject(new Error(res.msg || '接口返回错误'))
    }

    return res
  },
  error => {
    // 清理加载动画
    if (error.config) {
      if (error.config.loadingInstance) {
        error.config.loadingInstance.close()
      }
    }

    // 网络错误处理
    let errorMsg = '网络请求失败，请稍后重试'
    if (error.response) {
      const { status, data } = error.response
      switch (status) {
        case 400:
          errorMsg = `请求参数错误: ${data?.msg || ''}`
          break
        case 404:
          errorMsg = '请求的资源不存在'
          break
        case 500:
          errorMsg = '服务器内部错误，请联系管理员'
          break
        default:
          errorMsg = `请求失败 [${status}]: ${data?.msg || ''}`
      }
    } else if (error.message.includes('timeout')) {
      errorMsg = '请求超时，请稍后重试'
    }

    Message.error(errorMsg)
    return Promise.reject(error)
  }
)

export default request
