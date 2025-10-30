import { mockApi } from '@/mock/mockData'
// 查询档案类型分布接口
/**
 * 多分区表格API脚本
 * 格式说明：每个分区独立查询接口，统一保存/删除接口
 */
//  import request from '@/utils/request'; //  若依框架默认请求工具

//  ====================== 分区一 API ======================
/**
 * 分区一：查询数据列表
 * @returns {Promise} 请求Promise
 */
export function getPartition1Data() {
  return mockApi.getPartition1Data();
}

export function savePartition1Data(data) {
  return mockApi.savePartition1Data(data);
}
//  ====================== 分区二 API ======================
/**
 * 分区二：查询数据列表
 * @returns {Promise} 请求Promise
 */
export function getPartition2Data() {
  return mockApi.getPartition2Data();
}

//  ====================== 分区三 API ======================
export function getPartition3Data() {
  return mockApi.getPartition3Data();
}

//  ====================== 分区四 API ======================
export function getPartition4Data() {
  return mockApi.getPartition4Data();
}

//  ====================== 分区五 API ======================
export function getPartition5Data() {
  return mockApi.getPartition5Data();
}

//  ====================== 分区六 API ======================
export function getPartition6Data() {
  return mockApi.getPartition6Data();
}

//  ====================== 分区七 API ======================
export function getPartition7Data() {
  return mockApi.getPartition7Data();
}

//  ====================== 分区八 API ======================
export function getPartition8Data() {
  return mockApi.getPartition8Data();
}

//  ====================== 分区九 API ======================
export function getPartition9Data() {
  return mockApi.getPartition9Data();
}

export function getPartition10Data() {
  return mockApi.getPartition10Data();
}
//  ====================== 通用保存/删除 API ======================
/**
 * 通用：保存指定分区的所有表格数据（批量提交）
 * @param {Number} partitionNum 分区编号（1-9）
 * @param {Array} data 分区表格完整数据数组
 * @returns {Promise} 请求Promise
 */
export function savePartitionData(partitionNum, data) {
  return mockApi.savePartitionData(partitionNum, data);
}

/**
 * 通用：删除指定分区的单条数据（前端删除后，最终通过保存接口同步到后端）
 * 说明：此接口可选，若需实时删除可调用；若仅前端删除，保存时后端按完整数组处理即可
 * @param {Number} partitionNum 分区编号
 * @param {String/Number} id 数据ID
 * @returns {Promise} 请求Promise
 */
export function deletePartitionData(partitionNum, id) {
  return mockApi.deletePartitionData(partitionNum, id);
}