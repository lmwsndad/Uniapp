import {request} from '@/utils/request.js'
export const getHome=()=>{
    return request({
        url:'/index_category/data',
        method:'GET'
    })
}
// 分类页数据/category/app_category
export const getAppCategory=()=>{
    return request({
        url:`/category/app_category`,
        method:'GET',
    })
}