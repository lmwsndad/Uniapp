 
// 导入模块
import Request from 'luch-request'
 
// 实例化网络请求
const http = new Request({
  // 接口基地址
  baseURL: 'http://81.68.254.47/api',
  dataType:'json'
})
 
// 请求拦截器
http.interceptors.request.use(
  function (config) {
      let token=uni.getStorageSync('token')
    // 定义头信息，并保证接口调用传递的头信息
    // 能够覆盖在拦截器定义的头信息
    config.header = {
      // Authorization: '11111111',
      ...config.header,
      token
    }
    
    return config
  },
  function (error) {
    return Promise.reject(error)
  }
)
 
// 响应拦截器
http.interceptors.response.use(
  function ({ statusCode, data, config }) {
    // 解构出响应主体
    return data
  },
  function (error) {
    return Promise.reject(error)
  }
)

// let options={
//     url:'/home/data',
//     method:'GET',
//     data:{username:'tom',passworld:'123456'},
// }
 // 二次封装
 function request(options){
     if(options.method.toLowerCase()==='get'){
         options.params=options.data
     }
     let obj={
         url:http.config.baseURL+options.url,
         method:options.method||'GET',
         data:options.data||{}
     }
     return http.request(obj)
 }
 
 
// 导出配置好的模网络模块
export { request }