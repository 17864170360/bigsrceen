// 模拟数据生成工具函数
function generateRandomData(count, min, max) {
  return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}



// 模拟数据配置
const mockDataConfig = {
  // 分区一：档案类型分布
  partition1: {
    xData: ['文书档案', '科技档案', '会计档案', '人事档案', '声像档案', '电子档案', '实物档案'],
    seriesData: [
      { name: '文书档案', value: 2567 },
      { name: '科技档案', value: 1845 },
      { name: '会计档案', value: 1234 },
      { name: '人事档案', value: 987 },
      { name: '声像档案', value: 765 },
      { name: '电子档案', value: 543 },
      { name: '实物档案', value: 321 }
    ]
  },
  
  // 分区二：馆藏数量统计
  partition2: {
    xData: ['2018年', '2019年', '2020年', '2021年', '2022年', '2023年', '2024年'],
    seriesData: generateRandomData(7, 5000, 20000),
    tableData2: [
      { name: '总档案数', value: 123456 },
      { name: '已查阅数', value: 78901 },
      { name: '未查阅数', value: 44555 },
      { name: '数字化率', value: 85 }
    ]
  },
  
  // 分区三：档案利用统计
  partition3: {
    xData: ['查阅', '复制', '借阅', '摘录', '咨询', '其他'],
    seriesData: [
      { name: '查阅', value: 12345 },
      { name: '复制', value: 6789 },
      { name: '借阅', value: 4567 },
      { name: '摘录', value: 2345 },
      { name: '咨询', value: 890 }
    ]
  },
  
  // 分区四：档案 storage 类型统计
  partition4: {
    xData: ['纸质档案', '电子档案', '缩微胶片', '光盘', '其他'],
    seriesData: generateRandomData(5, 2000, 10000)
  },
  
  // 分区五：档案数字化统计
  partition5: {
    xData: ['已数字化', '未数字化', '数字化中'],
    seriesData: generateRandomData(3, 5000, 15000),
    tableData: [
      ['文书档案', 12345, 67890, 54321, '80%'],
      ['科技档案', 9876, 54321, 43457, '80%'],
      ['会计档案', 7654, 43210, 34568, '80%'],
      ['人事档案', 5432, 32109, 25687, '80%'],
      ['声像档案', 3210, 21098, 16878, '80%'],
      ['电子档案', 1098, 9876, 9876, '100%'],
      ['实物档案', 876, 7654, 3827, '50%']
    ]
  },
  
  // 分区六：档案使用统计
  partition6: {
    xData: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
    seriesData1: generateRandomData(12, 100, 500),
    seriesData2: generateRandomData(12, 50, 200)
  },
  
  // 分区七：仓库货架统计（库房上架占比）
  partition7: {
    xData: ['已上架', '待上架', '空架位'],
    seriesData: [
      { name: '已上架', value: 75 },
      { name: '待上架', value: 15 },
      { name: '空架位', value: 10 }
    ]
  },
  
  // 分区八：档案接收统计
  partition8: {
    xData: ['文书档案', '科技档案', '会计档案', '人事档案', '声像档案', '电子档案', '实物档案'],
    zhiData: generateRandomData(7, 500, 3000),
    numData: generateRandomData(7, 100, 500),
    numCopyData: generateRandomData(7, 50, 200)
  },
  
  // 分区九：档案使用目的统计
  partition9: {
    xData: ['工作需要', '学术研究', '个人查询', '其他'],
    seriesData: [
      { name: '工作需要', value: 1245 },
      { name: '学术研究', value: 567 },
      { name: '个人查询', value: 345 },
      { name: '其他', value: 123 }
    ]
  },
  
  // 分区十：系统表统计
  partition10: {
    systemName: '智慧档案大数据可视化平台',
    link: 'https://example.com',
    totalArchives: generateRandomData(1, 50000, 100000)[0],
    totalUsers: generateRandomData(1, 1000, 5000)[0],
    totalViews: generateRandomData(1, 10000, 50000)[0],
    todayViews: generateRandomData(1, 100, 500)[0]
  }
};

// 模拟API请求延迟
const mockDelay = 300;

// 模拟API接口
export const mockApi = {
  // 分区一
  getPartition1Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition1
        });
      }, mockDelay);
    });
  },
  
  savePartition1Data: (data) => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '保存成功',
          data: { success: true, count: data.length }
        });
      }, mockDelay);
    });
  },
  
  // 分区二
  getPartition2Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition2
        });
      }, mockDelay);
    });
  },
  
  // 分区三
  getPartition3Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition3
        });
      }, mockDelay);
    });
  },
  
  // 分区四
  getPartition4Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition4
        });
      }, mockDelay);
    });
  },
  
  // 分区五
  getPartition5Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition5
        });
      }, mockDelay);
    });
  },
  
  // 分区六
  getPartition6Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition6
        });
      }, mockDelay);
    });
  },
  
  // 分区七
  getPartition7Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition7
        });
      }, mockDelay);
    });
  },
  
  // 分区八
  getPartition8Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition8
        });
      }, mockDelay);
    });
  },
  
  // 分区九
  getPartition9Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition9
        });
      }, mockDelay);
    });
  },
  
  // 分区十
  getPartition10Data: () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: '成功',
          data: mockDataConfig.partition10
        });
      }, mockDelay);
    });
  },
  
  // 通用保存接口
  savePartitionData: (partitionNum, data) => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: `分区${partitionNum}保存成功`,
          data: { success: true, partitionNum, count: data.length }
        });
      }, mockDelay);
    });
  },
  
  // 通用删除接口
  deletePartitionData: (partitionNum, id) => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: `分区${partitionNum}数据删除成功`,
          data: { success: true, partitionNum, id }
        });
      }, mockDelay);
    });
  }
};