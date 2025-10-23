import request from '@/utils/request'

// 查询订阅邮箱列表
export function listSubscribe(query) {
  return request({
    url: '/system/subscribe/list',
    method: 'get',
    params: query
  })
}

// 查询订阅邮箱详细
export function getSubscribe(id) {
  return request({
    url: '/system/subscribe/' + id,
    method: 'get'
  })
}

// 新增订阅邮箱
export function addSubscribe(data) {
  return request({
    url: '/system/subscribe',
    method: 'post',
    data: data
  })
}

// 修改订阅邮箱
export function updateSubscribe(data) {
  return request({
    url: '/system/subscribe',
    method: 'put',
    data: data
  })
}

// 删除订阅邮箱
export function delSubscribe(id) {
  return request({
    url: '/system/subscribe/' + id,
    method: 'delete'
  })
}

// 导出订阅邮箱
export function exportSubscribe(query) {
  return request({
    url: '/system/subscribe/export',
    method: 'get',
    params: query
  })
}