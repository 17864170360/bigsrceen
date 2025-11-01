<template>
  <div class="flow-editor-container">
    <!-- 工具栏 -->
    <div class="toolbar">
      <el-button type="primary" @click="addNode('start')">开始节点</el-button>
      <el-button type="primary" @click="addNode('task')">任务节点</el-button>
      <el-button type="primary" @click="addNode('decision')">判断节点</el-button>
      <el-button type="primary" @click="addNode('end')">结束节点</el-button>
      <el-button type="success" @click="toggleSimulation">
        {{ isSimulating ? '停止模拟' : '开始模拟' }}
      </el-button>
      <el-button type="warning" @click="stepSimulation">单步执行</el-button>
      <el-button type="info" @click="undo">撤销</el-button>
      <el-button type="info" @click="redo">重做</el-button>
      <el-button type="danger" @click="clearCanvas">清空画布</el-button>
      <el-button type="success" @click="saveFlow">保存流程</el-button>
      <el-button type="primary" @click="loadFlow">加载流程</el-button>
    </div>

    <!-- 画布区域 -->
    <div class="canvas-container" ref="canvasContainer">
      <canvas ref="canvas" @mousedown="onCanvasMouseDown" @mousemove="onCanvasMouseMove" @mouseup="onCanvasMouseUp" @mouseleave="onCanvasMouseUp" @wheel="onCanvasWheel"></canvas>
      <svg ref="svg" class="svg-overlay"></svg>
      
      <!-- 网格背景 -->
      <div class="grid"></div>
      
      <!-- 节点模板（用于拖拽创建） -->
      <div class="node-templates">
        <div class="node-template start-node" data-type="start" draggable="true" @dragstart="onNodeTemplateDragStart">
          <div class="node-content">开始</div>
        </div>
        <div class="node-template task-node" data-type="task" draggable="true" @dragstart="onNodeTemplateDragStart">
          <div class="node-content">任务</div>
        </div>
        <div class="node-template decision-node" data-type="decision" draggable="true" @dragstart="onNodeTemplateDragStart">
          <div class="node-content">判断</div>
        </div>
        <div class="node-template end-node" data-type="end" draggable="true" @dragstart="onNodeTemplateDragStart">
          <div class="node-content">结束</div>
        </div>
      </div>
    </div>

    <!-- 属性编辑面板 -->
    <div class="property-panel" v-if="selectedElement">
      <el-card title="属性编辑" :bordered="false">
        <template v-if="selectedElement.type === 'node'">
          <el-form :model="selectedElement.data" label-width="80px">
            <el-form-item label="节点名称">
              <el-input v-model="selectedElement.data.label"></el-input>
            </el-form-item>
            <el-form-item label="节点类型">
              <el-select v-model="selectedElement.data.nodeType" disabled>
                <el-option label="开始节点" value="start"></el-option>
                <el-option label="任务节点" value="task"></el-option>
                <el-option label="判断节点" value="decision"></el-option>
                <el-option label="结束节点" value="end"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="节点颜色">
              <el-color-picker v-model="selectedElement.data.color"></el-color-picker>
            </el-form-item>
            <el-form-item label="边框颜色">
              <el-color-picker v-model="selectedElement.data.borderColor"></el-color-picker>
            </el-form-item>
            <el-form-item label="字体颜色">
              <el-color-picker v-model="selectedElement.data.textColor"></el-color-picker>
            </el-form-item>
          </el-form>
        </template>
        
        <template v-else-if="selectedElement.type === 'edge'">
          <el-form :model="selectedElement.data" label-width="80px">
            <el-form-item label="连线标签">
              <el-input v-model="selectedElement.data.label"></el-input>
            </el-form-item>
            <el-form-item label="连线颜色">
              <el-color-picker v-model="selectedElement.data.color"></el-color-picker>
            </el-form-item>
            <el-form-item label="连线宽度">
              <el-slider v-model="selectedElement.data.width" min="1" max="10"></el-slider>
            </el-form-item>
            <el-form-item label="连线类型">
              <el-select v-model="selectedElement.data.lineType">
                <el-option label="直线" value="straight"></el-option>
                <el-option label="贝塞尔曲线" value="bezier"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="状态标记">
              <el-select v-model="selectedElement.data.status">
                <el-option label="正常" value="normal"></el-option>
                <el-option label="警告" value="warning"></el-option>
                <el-option label="错误" value="error"></el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </template>
      </el-card>
    </div>

    <!-- 模拟控制面板 -->
    <div class="simulation-panel" v-if="isSimulating">
      <el-card title="模拟控制" :bordered="false">
        <el-form label-width="80px">
          <el-form-item label="执行速度">
            <el-slider v-model="simulationSpeed" min="100" max="2000" step="100"></el-slider>
          </el-form-item>
          <el-form-item label="当前节点">
            <el-tag>{{ currentSimulationNode ? currentSimulationNode.data.label : '未开始' }}</el-tag>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="pauseSimulation" v-if="!isSimulationPaused">暂停</el-button>
            <el-button type="success" @click="resumeSimulation" v-else>继续</el-button>
            <el-button type="danger" @click="stopSimulation">停止</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FlowEditor',
  data() {
    return {
      canvas: null,
      ctx: null,
      svg: null,
      nodes: [],
      edges: [],
      selectedElement: null,
      draggingNode: null,
      connectingEdge: null,
      panOffset: { x: 0, y: 0 },
      scale: 1,
      lastMousePos: { x: 0, y: 0 },
      isPanning: false,
      isConnecting: false,
      connectionStart: null,
      history: [],
      historyIndex: -1,
      isSimulating: false,
      isSimulationPaused: false,
      simulationSpeed: 1000,
      currentSimulationNode: null,
      simulationTimer: null,
      particleAnimations: []
    };
  },
  mounted() {
    this.initCanvas();
    this.initSVG();
    this.updateCanvasSize();
    window.addEventListener('resize', this.updateCanvasSize);
    this.render();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateCanvasSize);
    this.stopSimulation();
  },
  methods: {
    initCanvas() {
      this.canvas = this.$refs.canvas;
      this.ctx = this.canvas.getContext('2d');
      this.updateCanvasSize();
    },
    
    initSVG() {
      this.svg = this.$refs.svg;
      this.updateCanvasSize();
    },
    
    updateCanvasSize() {
      const container = this.$refs.canvasContainer;
      this.canvas.width = container.clientWidth;
      this.canvas.height = container.clientHeight;
      this.svg.setAttribute('width', container.clientWidth);
      this.svg.setAttribute('height', container.clientHeight);
      this.render();
    },
    
    render() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // 应用缩放和平移
      this.ctx.save();
      this.ctx.translate(this.panOffset.x, this.panOffset.y);
      this.ctx.scale(this.scale, this.scale);
      
      // 绘制连线
      this.edges.forEach(edge => this.drawEdge(edge));
      
      // 绘制节点
      this.nodes.forEach(node => this.drawNode(node));
      
      // 绘制正在连接的连线
      if (this.connectingEdge) {
        this.drawEdge(this.connectingEdge);
      }
      
      this.ctx.restore();
    },
    
    drawNode(node) {
      const { x, y, width, height } = node;
      const { label, color, borderColor, textColor, nodeType } = node.data;
      
      // 绘制节点背景
      this.ctx.fillStyle = color || '#ffffff';
      this.ctx.strokeStyle = borderColor || '#409EFF';
      this.ctx.lineWidth = 2;
      
      switch (nodeType) {
        case 'start':
        case 'end':
          this.ctx.beginPath();
          this.ctx.arc(x + width / 2, y + height / 2, width / 2, 0, Math.PI * 2);
          this.ctx.fill();
          this.ctx.stroke();
          break;
        case 'decision':
          this.ctx.beginPath();
          this.ctx.moveTo(x + width / 2, y);
          this.ctx.lineTo(x + width, y + height / 2);
          this.ctx.lineTo(x + width / 2, y + height);
          this.ctx.lineTo(x, y + height / 2);
          this.ctx.closePath();
          this.ctx.fill();
          this.ctx.stroke();
          break;
        default:
          this.ctx.fillRect(x, y, width, height);
          this.ctx.strokeRect(x, y, width, height);
      }
      
      // 绘制节点标签
      this.ctx.fillStyle = textColor || '#333333';
      this.ctx.font = '14px Arial';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText(label, x + width / 2, y + height / 2);
      
      // 绘制节点端口
      this.drawNodePorts(node);
    },
    
    drawNodePorts(node) {
      const { x, y, width, height } = node;
      const portRadius = 4;
      
      // 顶部端口
      this.ctx.fillStyle = '#409EFF';
      this.ctx.beginPath();
      this.ctx.arc(x + width / 2, y - portRadius, portRadius, 0, Math.PI * 2);
      this.ctx.fill();
      
      // 底部端口
      this.ctx.beginPath();
      this.ctx.arc(x + width / 2, y + height + portRadius, portRadius, 0, Math.PI * 2);
      this.ctx.fill();
      
      // 左侧端口
      this.ctx.beginPath();
      this.ctx.arc(x - portRadius, y + height / 2, portRadius, 0, Math.PI * 2);
      this.ctx.fill();
      
      // 右侧端口
      this.ctx.beginPath();
      this.ctx.arc(x + width + portRadius, y + height / 2, portRadius, 0, Math.PI * 2);
      this.ctx.fill();
    },
    
    drawEdge(edge) {
      const { source, target, data } = edge;
      const { color, width, lineType, label, status } = data;
      
      this.ctx.strokeStyle = color || '#909399';
      this.ctx.lineWidth = width || 2;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';
      
      // 根据状态设置样式
      if (status === 'warning') {
        this.ctx.strokeStyle = '#E6A23C';
      } else if (status === 'error') {
        this.ctx.strokeStyle = '#F56C6C';
      }
      
      this.ctx.beginPath();
      
      if (lineType === 'bezier' && target) {
        // 贝塞尔曲线
        const midX = (source.x + target.x) / 2;
        const midY = (source.y + target.y) / 2;
        this.ctx.moveTo(source.x, source.y);
        this.ctx.quadraticCurveTo(midX, source.y, midX, midY);
        this.ctx.quadraticCurveTo(midX, target.y, target.x, target.y);
      } else {
        // 直线
        this.ctx.moveTo(source.x, source.y);
        if (target) {
          this.ctx.lineTo(target.x, target.y);
        } else {
          // 正在连接的连线
          this.ctx.lineTo(this.lastMousePos.x, this.lastMousePos.y);
        }
      }
      
      this.ctx.stroke();
      
      // 绘制连线标签
      if (label && target) {
        const midX = (source.x + target.x) / 2;
        const midY = (source.y + target.y) / 2;
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(midX - 30, midY - 15, 60, 30);
        this.ctx.strokeRect(midX - 30, midY - 15, 60, 30);
        this.ctx.fillStyle = color || '#909399';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(label, midX, midY);
      }
      
      // 绘制箭头
      if (target) {
        this.drawArrowhead(source, target);
      }
    },
    
    drawArrowhead(source, target) {
      const arrowSize = 8;
      const angle = Math.atan2(target.y - source.y, target.x - source.x);
      
      this.ctx.beginPath();
      this.ctx.moveTo(target.x, target.y);
      this.ctx.lineTo(
        target.x - arrowSize * Math.cos(angle - Math.PI / 6),
        target.y - arrowSize * Math.sin(angle - Math.PI / 6)
      );
      this.ctx.lineTo(
        target.x - arrowSize * Math.cos(angle + Math.PI / 6),
        target.y - arrowSize * Math.sin(angle + Math.PI / 6)
      );
      this.ctx.closePath();
      this.ctx.fill();
    },
    
    addNode(type, x = 100, y = 100) {
      const nodeTypes = {
        start: { width: 60, height: 60, color: '#67C23A', label: '开始', nodeType: 'start' },
        task: { width: 120, height: 60, color: '#409EFF', label: '任务', nodeType: 'task' },
        decision: { width: 80, height: 80, color: '#E6A23C', label: '判断', nodeType: 'decision' },
        end: { width: 60, height: 60, color: '#F56C6C', label: '结束', nodeType: 'end' }
      };
      
      const nodeData = nodeTypes[type];
      const node = {
        id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        x,
        y,
        width: nodeData.width,
        height: nodeData.height,
        data: {
          label: nodeData.label,
          nodeType: type,
          color: nodeData.color,
          borderColor: '#409EFF',
          textColor: '#333333',
          properties: {} // 用于存储自定义属性
        },
        ports: [
          { id: 'top', x: nodeData.width / 2, y: -4, direction: 'top' },
          { id: 'bottom', x: nodeData.width / 2, y: nodeData.height + 4, direction: 'bottom' },
          { id: 'left', x: -4, y: nodeData.height / 2, direction: 'left' },
          { id: 'right', x: nodeData.width + 4, y: nodeData.height / 2, direction: 'right' }
        ]
      };
      
      this.nodes.push(node);
      this.saveHistory();
      this.render();
      
      return node;
    },
    
    addEdge(sourceNode, sourcePort, targetNode, targetPort) {
      const source = this.getPortPosition(sourceNode, sourcePort);
      const target = this.getPortPosition(targetNode, targetPort);
      
      const edge = {
        id: `edge-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        source,
        target,
        sourceNodeId: sourceNode.id,
        sourcePortId: sourcePort.id,
        targetNodeId: targetNode.id,
        targetPortId: targetPort.id,
        data: {
          label: '',
          color: '#909399',
          width: 2,
          lineType: 'bezier',
          status: 'normal'
        }
      };
      
      this.edges.push(edge);
      this.saveHistory();
      this.render();
      
      return edge;
    },
    
    getPortPosition(node, port) {
      return {
        x: node.x + port.x,
        y: node.y + port.y
      };
    },
    
    findNodeAtPosition(x, y) {
      return this.nodes.find(node => {
        return x >= node.x && x <= node.x + node.width && y >= node.y && y <= node.y + node.height;
      });
    },
    
    findPortAtPosition(x, y) {
      for (const node of this.nodes) {
        for (const port of node.ports) {
          const portX = node.x + port.x;
          const portY = node.y + port.y;
          if (Math.abs(x - portX) <= 4 && Math.abs(y - portY) <= 4) {
            return { node, port };
          }
        }
      }
      return null;
    },
    
    onCanvasMouseDown(e) {
      const rect = this.canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left - this.panOffset.x) / this.scale;
      const y = (e.clientY - rect.top - this.panOffset.y) / this.scale;
      
      this.lastMousePos = { x, y };
      
      // 检查是否点击了节点端口
      const port = this.findPortAtPosition(x, y);
      if (port) {
        this.isConnecting = true;
        this.connectionStart = port;
        this.connectingEdge = {
          source: this.getPortPosition(port.node, port.port),
          target: null,
          data: {
            label: '',
            color: '#909399',
            width: 2,
            lineType: 'bezier',
            status: 'normal'
          }
        };
        this.render();
        return;
      }
      
      // 检查是否点击了节点
      const node = this.findNodeAtPosition(x, y);
      if (node) {
        this.draggingNode = node;
        this.selectedElement = { type: 'node', data: node.data };
        this.render();
        return;
      }
      
      // 检查是否点击了连线
      const edge = this.findEdgeAtPosition(x, y);
      if (edge) {
        this.selectedElement = { type: 'edge', data: edge.data };
        this.render();
        return;
      }
      
      // 否则开始平移画布
      this.isPanning = true;
      this.selectedElement = null;
    },
    
    onCanvasMouseMove(e) {
      const rect = this.canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left - this.panOffset.x) / this.scale;
      const y = (e.clientY - rect.top - this.panOffset.y) / this.scale;
      
      this.lastMousePos = { x, y };
      
      if (this.isPanning) {
        // 平移画布
        const deltaX = e.clientX - this.lastMousePos.x;
        const deltaY = e.clientY - this.lastMousePos.y;
        this.panOffset.x += deltaX;
        this.panOffset.y += deltaY;
        this.lastMousePos = { x: e.clientX, y: e.clientY };
        this.render();
      } else if (this.draggingNode) {
        // 拖拽节点
        const deltaX = x - this.draggingNode.x - this.draggingNode.width / 2;
        const deltaY = y - this.draggingNode.y - this.draggingNode.height / 2;
        this.draggingNode.x += deltaX;
        this.draggingNode.y += deltaY;
        
        // 更新与该节点相关的连线
        this.edges.forEach(edge => {
          if (edge.sourceNodeId === this.draggingNode.id) {
            edge.source = this.getPortPosition(this.draggingNode, this.draggingNode.ports.find(p => p.id === edge.sourcePortId));
          }
          if (edge.targetNodeId === this.draggingNode.id) {
            edge.target = this.getPortPosition(this.draggingNode, this.draggingNode.ports.find(p => p.id === edge.targetPortId));
          }
        });
        
        this.render();
      } else if (this.isConnecting) {
        // 更新正在连接的连线
        this.connectingEdge.target = { x, y };
        this.render();
      }
    },
    
    onCanvasMouseUp(e) {
      if (this.isConnecting) {
        const rect = this.canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left - this.panOffset.x) / this.scale;
        const y = (e.clientY - rect.top - this.panOffset.y) / this.scale;
        
        // 检查是否连接到了另一个节点的端口
        const port = this.findPortAtPosition(x, y);
        if (port && port.node.id !== this.connectionStart.node.id) {
          this.addEdge(this.connectionStart.node, this.connectionStart.port, port.node, port.port);
        }
        
        this.isConnecting = false;
        this.connectionStart = null;
        this.connectingEdge = null;
        this.render();
      }
      
      this.isPanning = false;
      this.draggingNode = null;
    },
    
    onCanvasWheel(e) {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      // 计算缩放中心
      const scaleCenterX = (mouseX - this.panOffset.x) / this.scale;
      const scaleCenterY = (mouseY - this.panOffset.y) / this.scale;
      
      // 缩放
      const scaleFactor = e.deltaY > 0 ? 0.9 : 1.1;
      this.scale *= scaleFactor;
      
      // 调整平移偏移量，使缩放中心保持在鼠标位置
      this.panOffset.x = mouseX - scaleCenterX * this.scale;
      this.panOffset.y = mouseY - scaleCenterY * this.scale;
      
      this.render();
    },
    
    onNodeTemplateDragStart(e) {
      e.dataTransfer.setData('nodeType', e.target.getAttribute('data-type'));
    },
    
    findEdgeAtPosition(x, y) {
      // 简化的连线点击检测
      for (const edge of this.edges) {
        const { source, target } = edge;
        if (!target) continue;
        
        // 计算连线的 bounding box
        const minX = Math.min(source.x, target.x);
        const maxX = Math.max(source.x, target.x);
        const minY = Math.min(source.y, target.y);
        const maxY = Math.max(source.y, target.y);
        
        // 扩展 bounding box 以提高点击检测的灵敏度
        const padding = 5 / this.scale;
        if (x >= minX - padding && x <= maxX + padding && y >= minY - padding && y <= maxY + padding) {
          // 更精确的连线点击检测
          if (this.isPointOnLine(x, y, source, target, padding)) {
            return edge;
          }
        }
      }
      return null;
    },
    
    isPointOnLine(x, y, p1, p2, tolerance) {
      // 计算点到直线的距离
      const A = x - p1.x;
      const B = y - p1.y;
      const C = p2.x - p1.x;
      const D = p2.y - p1.y;
      
      const dot = A * C + B * D;
      const lenSq = C * C + D * D;
      let param = -1;
      
      if (lenSq !== 0) {
        param = dot / lenSq;
      }
      
      let xx, yy;
      
      if (param < 0) {
        xx = p1.x;
        yy = p1.y;
      } else if (param > 1) {
        xx = p2.x;
        yy = p2.y;
      } else {
        xx = p1.x + param * C;
        yy = p1.y + param * D;
      }
      
      const dx = x - xx;
      const dy = y - yy;
      return Math.sqrt(dx * dx + dy * dy) <= tolerance;
    },
    
    saveHistory() {
      // 保存当前状态到历史记录
      const state = {
        nodes: JSON.parse(JSON.stringify(this.nodes)),
        edges: JSON.parse(JSON.stringify(this.edges))
      };
      
      // 如果当前不是在历史记录的最新位置，截断历史记录
      if (this.historyIndex < this.history.length - 1) {
        this.history = this.history.slice(0, this.historyIndex + 1);
      }
      
      this.history.push(state);
      this.historyIndex = this.history.length - 1;
      
      // 限制历史记录的最大数量
      if (this.history.length > 50) {
        this.history.shift();
        this.historyIndex--;
      }
    },
    
    undo() {
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.loadHistoryState(this.history[this.historyIndex]);
      }
    },
    
    redo() {
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex++;
        this.loadHistoryState(this.history[this.historyIndex]);
      }
    },
    
    loadHistoryState(state) {
      this.nodes = JSON.parse(JSON.stringify(state.nodes));
      this.edges = JSON.parse(JSON.stringify(state.edges));
      this.selectedElement = null;
      this.render();
    },
    
    clearCanvas() {
      this.$confirm('确定要清空画布吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.nodes = [];
        this.edges = [];
        this.selectedElement = null;
        this.saveHistory();
        this.render();
      }).catch(() => {
        // 取消操作
      });
    },
    
    saveFlow() {
      const flowData = {
        nodes: this.nodes,
        edges: this.edges,
        timestamp: Date.now(),
        name: `流程_${new Date().toLocaleString()}`
      };
      
      localStorage.setItem('flowEditorData', JSON.stringify(flowData));
      this.$message.success('流程已保存到本地');
    },
    
    loadFlow() {
      const flowData = localStorage.getItem('flowEditorData');
      if (flowData) {
        this.$confirm('确定要加载已保存的流程吗？当前未保存的内容将丢失。', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          const data = JSON.parse(flowData);
          this.nodes = data.nodes;
          this.edges = data.edges;
          this.selectedElement = null;
          this.saveHistory();
          this.render();
          this.$message.success('流程已加载');
        }).catch(() => {
          // 取消操作
        });
      } else {
        this.$message.warning('没有找到已保存的流程');
      }
    },
    
    toggleSimulation() {
      if (this.isSimulating) {
        this.stopSimulation();
      } else {
        this.startSimulation();
      }
    },
    
    startSimulation() {
      // 找到开始节点
      const startNode = this.nodes.find(node => node.data.nodeType === 'start');
      if (!startNode) {
        this.$message.warning('请先添加开始节点');
        return;
      }
      
      this.isSimulating = true;
      this.isSimulationPaused = false;
      this.currentSimulationNode = startNode;
      
      // 开始模拟
      this.simulationTimer = setInterval(() => {
        if (!this.isSimulationPaused) {
          this.executeSimulationStep();
        }
      }, this.simulationSpeed);
      
      // 高亮开始节点
      this.highlightNode(startNode);
    },
    
    executeSimulationStep() {
      if (!this.currentSimulationNode) {
        this.stopSimulation();
        return;
      }
      
      // 找到当前节点的所有输出连线
      const outgoingEdges = this.edges.filter(edge => edge.sourceNodeId === this.currentSimulationNode.id);
      
      if (outgoingEdges.length === 0) {
        // 没有输出连线，模拟结束
        this.stopSimulation();
        return;
      }
      
      // 选择下一个节点（简单起见，选择第一个输出连线）
      const nextEdge = outgoingEdges[0];
      const nextNode = this.nodes.find(node => node.id === nextEdge.targetNodeId);
      
      if (nextNode) {
        // 播放连线动画
        this.animateEdge(nextEdge);
        
        // 高亮下一个节点
        setTimeout(() => {
          this.currentSimulationNode = nextNode;
          this.highlightNode(nextNode);
          
          // 如果是结束节点，停止模拟
          if (nextNode.data.nodeType === 'end') {
            setTimeout(() => {
              this.stopSimulation();
            }, this.simulationSpeed);
          }
        }, this.simulationSpeed / 2);
      } else {
        // 没有找到下一个节点，模拟结束
        this.stopSimulation();
      }
    },
    
    stepSimulation() {
      if (!this.isSimulating) {
        this.startSimulation();
        this.isSimulationPaused = true;
      } else {
        this.isSimulationPaused = false;
        this.executeSimulationStep();
        this.isSimulationPaused = true;
      }
    },
    
    pauseSimulation() {
      this.isSimulationPaused = true;
    },
    
    resumeSimulation() {
      this.isSimulationPaused = false;
    },
    
    stopSimulation() {
      this.isSimulating = false;
      this.isSimulationPaused = false;
      this.currentSimulationNode = null;
      
      if (this.simulationTimer) {
        clearInterval(this.simulationTimer);
        this.simulationTimer = null;
      }
      
      // 清除所有动画
      this.clearAnimations();
      this.render();
    },
    
    highlightNode(node) {
      // 创建脉冲动画
      this.createPulseAnimation(node);
    },
    
    animateEdge(edge) {
      // 创建粒子流动动画
      this.createParticleAnimation(edge);
    },
    
    createPulseAnimation(node) {
      const pulseElement = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const centerX = node.x + node.width / 2;
      const centerY = node.y + node.height / 2;
      const maxRadius = Math.max(node.width, node.height) / 2 + 10;
      
      pulseElement.setAttribute('cx', centerX);
      pulseElement.setAttribute('cy', centerY);
      pulseElement.setAttribute('r', 0);
      pulseElement.setAttribute('fill', 'none');
      pulseElement.setAttribute('stroke', '#67C23A');
      pulseElement.setAttribute('stroke-width', 2);
      
      this.svg.appendChild(pulseElement);
      
      // 动画
      let radius = 0;
      const animationSpeed = 2;
      
      const animate = () => {
        radius += animationSpeed;
        if (radius <= maxRadius) {
          pulseElement.setAttribute('r', radius);
          pulseElement.setAttribute('opacity', 1 - radius / maxRadius);
          requestAnimationFrame(animate);
        } else {
          this.svg.removeChild(pulseElement);
        }
      };
      
      animate();
      this.particleAnimations.push(pulseElement);
    },
    
    createParticleAnimation(edge) {
      const particleElement = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      
      particleElement.setAttribute('r', 3);
      particleElement.setAttribute('fill', '#409EFF');
      
      this.svg.appendChild(particleElement);
      
      // 计算粒子运动路径
      const { source, target } = edge;
      const startX = source.x;
      const startY = source.y;
      const endX = target.x;
      const endY = target.y;
      
      // 动画
      let progress = 0;
      const animationSpeed = 0.02;
      
      const animate = () => {
        progress += animationSpeed;
        if (progress <= 1) {
          const x = startX + (endX - startX) * progress;
          const y = startY + (endY - startY) * progress;
          particleElement.setAttribute('cx', x);
          particleElement.setAttribute('cy', y);
          requestAnimationFrame(animate);
        } else {
          this.svg.removeChild(particleElement);
        }
      };
      
      animate();
      this.particleAnimations.push(particleElement);
    },
    
    clearAnimations() {
      this.particleAnimations.forEach(element => {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      });
      this.particleAnimations = [];
    }
  }
};
</script>

<style scoped>
.flow-editor-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background-color: #f5f7fa;
}

.toolbar {
  display: flex;
  gap: 10px;
  padding: 10px;
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7ed;
  flex-wrap: wrap;
}

.canvas-container {
  flex: 1;
  position: relative;
  overflow: hidden;
  background-color: #ffffff;
}

canvas {
  display: block;
  cursor: crosshair;
}

.svg-overlay {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
}

.grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
  background-size: 20px 20px;
  pointer-events: none;
}

.node-templates {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.node-template {
  padding: 10px;
  border: 1px solid #409EFF;
  border-radius: 4px;
  background-color: #ffffff;
  cursor: move;
  user-select: none;
  text-align: center;
  min-width: 80px;
}

.node-template:hover {
  border-color: #67C23A;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.start-node {
  border-color: #67C23A;
  background-color: rgba(103, 194, 58, 0.1);
}

.task-node {
  border-color: #409EFF;
  background-color: rgba(64, 158, 255, 0.1);
}

.decision-node {
  border-color: #E6A23C;
  background-color: rgba(230, 162, 60, 0.1);
}

.end-node {
  border-color: #F56C6C;
  background-color: rgba(245, 108, 108, 0.1);
}

.property-panel {
  position: absolute;
  top: 10px;
  right: 120px;
  width: 300px;
  max-height: calc(100% - 20px);
  overflow-y: auto;
  z-index: 100;
}

.simulation-panel {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 300px;
  z-index: 100;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a1a1a1;
}
</style>