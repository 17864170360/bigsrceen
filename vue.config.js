const path = require('path')
const resolve = dir => {
  return path.join(__dirname, dir)
}
module.exports = {
  publicPath: './',
  devServer: {
    host: '0.0.0.0',
    port: 9527,
    open: true,
    proxy: {
      // detail: https://cli.vuejs.org/config/#devserver-proxy  
      [process.env.VUE_APP_BASE_API]: {
        target: `http://localhost:8082`,
        //target: `http://192.192.1.10:8080`,
        changeOrigin: true,
        pathRewrite: {
          ['^' + process.env.VUE_APP_BASE_API]: ''
        }
      }
    },
    allowedHosts: [
      'localhost',
      '192.168.1.100',  // 你的本地IP
      'custom.local'    // 自定义本地域名
    ]
  },
  transpileDependencies: [],
  chainWebpack: config => {
    config.resolve.alias
      .set('_c', resolve('src/components')) // key,value自行定义，比如.set('@@', resolve('src/components'))
  },
}