<template>
  <div class="physics-sandbox">
    <div class="controls">
      <div class="control-group">
        <label>形状选择:</label>
        <select v-model="selectedShape">
          <option value="circle">圆形</option>
          <option value="rectangle">矩形</option>
          <option value="triangle">三角形</option>
          <option value="pentagon">五边形</option>
        </select>
      </div>
      
      <div class="control-group">
        <label>质量:</label>
        <input type="range" min="0.1" max="10" step="0.1" v-model.number="objectParams.mass">
        <span>{{ objectParams.mass.toFixed(1) }}</span>
      </div>
      
      <div class="control-group">
        <label>摩擦系数:</label>
        <input type="range" min="0" max="1" step="0.01" v-model.number="objectParams.friction">
        <span>{{ objectParams.friction.toFixed(2) }}</span>
      </div>
      
      <div class="control-group">
        <label>弹性系数:</label>
        <input type="range" min="0" max="1" step="0.01" v-model.number="objectParams.restitution">
        <span>{{ objectParams.restitution.toFixed(2) }}</span>
      </div>
      
      <div class="control-group">
        <label>旋转惯性:</label>
        <input type="range" min="0" max="1" step="0.01" v-model.number="objectParams.inertia">
        <span>{{ objectParams.inertia.toFixed(2) }}</span>
      </div>
      
      <div class="control-group">
        <label>重力大小:</label>
        <input type="range" min="-2" max="2" step="0.1" v-model.number="gravity.y">
        <span>{{ gravity.y.toFixed(1) }}</span>
      </div>
      
      <div class="control-group">
        <label>重力方向:</label>
        <input type="range" min="-90" max="90" step="1" v-model.number="gravityAngle">
        <span>{{ gravityAngle }}°</span>
      </div>
      
      <div class="control-group">
        <label>鼠标排斥力:</label>
        <input type="range" min="0" max="100" step="1" v-model.number="mouseRepulsion">
        <span>{{ mouseRepulsion }}</span>
      </div>
      
      <div class="control-group">
        <button @click="startSimulation" v-if="!isStarted" class="btn btn-success">开始</button>
        <button @click="toggleSimulation" v-else class="btn btn-primary">
          {{ isPaused ? '继续' : '暂停' }}
        </button>
        <button @click="resetSimulation" class="btn btn-danger">重置</button>
        <button @click="createRandomObjects" class="btn btn-success">生成30个随机物体</button>
        <button @click="createChain" class="btn btn-info">创建链条</button>
        <button @click="createSpring" class="btn btn-warning">创建弹簧</button>
      </div>
    </div>
    
    <canvas ref="canvas" class="physics-canvas"></canvas>
  </div>
</template>

<script>
import Matter from 'matter-js';

export default {
  name: 'PhysicsSandbox',
  data() {
    return {
      engine: null,
      render: null,
      world: null,
      mouse: null,
      mouseConstraint: null,
      isPaused: false,
      isStarted: false,
      selectedShape: 'circle',
      objectParams: {
        mass: 1,
        friction: 0.01, // 降低摩擦系数
        restitution: 0.5,
        inertia: 0.5
      },
      gravity: {
        x: 0,
        y: 5 // 增加重力强度
      },
      gravityAngle: 90,
      mouseRepulsion: 50,
      objects: []
    };
  },
  mounted() {
      this.initPhysics();
      this.setupEventListeners();
      console.log('Canvas dimensions:', this.$refs.canvas.clientWidth, this.$refs.canvas.clientHeight);
    },
  beforeDestroy() {
    this.cleanup();
  },
  computed: {
    gravityAngleRadians() {
      return this.gravityAngle * Math.PI / 180;
    }
  },
  methods: {
    initPhysics() {
      console.log('Canvas ref:', this.$refs.canvas);
      // 创建引擎
      this.engine = Matter.Engine.create();
      this.world = this.engine.world;
      
      // 设置重力
      this.updateGravityDirection();
      
      // 创建渲染器
      this.render = Matter.Render.create({
        canvas: this.$refs.canvas,
        engine: this.engine,
        options: {
          width: this.$refs.canvas.clientWidth,
          height: this.$refs.canvas.clientHeight,
          wireframes: false,
          background: '#16213e' // 匹配CSS背景色
        }
      });
      
      // 启动引擎和渲染器
      Matter.Engine.run(this.engine);
      Matter.Render.run(this.render);
      
      // 设置状态
      this.isStarted = true;
      this.isPaused = false;
      
      // 添加引擎更新调试日志
      Matter.Events.on(this.engine, 'tick', () => {
        console.log('Engine ticked');
        console.log('World bodies:', this.world.bodies.length);
        if (this.objects.length > 0) {
          console.log('First object position:', this.objects[0].position);
          console.log('First object velocity:', this.objects[0].velocity);
          console.log('First object acceleration:', this.objects[0].acceleration);
          console.log('First object force:', this.objects[0].force);
        }
      });
      
      // 添加渲染事件日志
      Matter.Events.on(this.render, 'afterRender', () => {
        console.log('Render frame completed');
      });
      
      // 创建鼠标交互
      this.mouse = Matter.Mouse.create(this.$refs.canvas);
      this.mouseConstraint = Matter.MouseConstraint.create(this.engine, {
        mouse: this.mouse,
        constraint: {
          stiffness: 0.5,
          render: {
            visible: false
          }
        }
      });
      
      Matter.World.add(this.world, this.mouseConstraint);
      
      // 创建边界
      this.createBoundaries();
      
      // 定时检测鼠标位置，施加排斥力
      setInterval(() => {
        this.applyMouseRepulsion();
      }, 16);
      
      // 添加调试信息
      console.log('引擎已创建:', this.engine);
      console.log('重力设置:', this.world.gravity);
      console.log('渲染器已创建:', this.render);
      console.log('引擎是否正在运行:', this.engine.running);
      console.log('渲染器DOM元素:', this.render.canvas);
    },
    
    setupEventListeners() {
      // 窗口大小调整
      window.addEventListener('resize', this.handleResize);
      
      // 点击生成物体
      this.$refs.canvas.addEventListener('click', this.createObject);
    },
    
    handleResize() {
      if (this.render) {
        this.render.canvas.width = this.$refs.canvas.clientWidth;
        this.render.canvas.height = this.$refs.canvas.clientHeight;
        Matter.World.clear(this.world, false);
        this.createBoundaries();
      }
    },
    
    updateGravityDirection() {
      // 根据重力角度和大小计算重力分量
      const angle = this.gravityAngleRadians;
      const magnitude = Math.abs(this.gravity.y);
      
      // 在Matter.js中，y轴向下为正，所以需要将重力方向调整为向下
      this.world.gravity.x = Math.cos(angle) * magnitude;
      this.world.gravity.y = Math.sin(angle) * magnitude;
      
      // 确保重力开启
      this.world.gravity.scale = 1;
      
      // 添加调试信息
      console.log('重力方向已更新:', this.world.gravity);
      console.log('重力角度:', this.gravityAngle);
      console.log('重力大小:', magnitude);
      
      // 实时跟踪重力变化
      setInterval(() => {
        console.log('当前重力设置:', this.world.gravity);
      }, 1000);
    },
    
    createBoundaries() {
      const width = this.$refs.canvas.clientWidth;
      const height = this.$refs.canvas.clientHeight;
      
      // 边界厚度
      const thickness = 20;
      
      console.log('Creating boundaries');
      console.log('Canvas width:', width);
      console.log('Canvas height:', height);
      
      // 创建边界
      const boundaries = [
        Matter.Bodies.rectangle(width / 2, -thickness / 2, width, thickness, { isStatic: true, render: { fillStyle: '#0f3460' } }),
        Matter.Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, { isStatic: true, render: { fillStyle: '#0f3460' } }),
        Matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height, { isStatic: true, render: { fillStyle: '#0f3460' } }),
        Matter.Bodies.rectangle(width + thickness / 2, height / 2, thickness, height, { isStatic: true, render: { fillStyle: '#0f3460' } })
      ];
      
      Matter.World.add(this.world, boundaries);
      console.log('Added boundaries to world');
      console.log('Total bodies in world:', this.world.bodies.length);
    },
    
    createObject(event) {
      const rect = this.$refs.canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      console.log('Creating object at position:', x, y);
      console.log('Selected shape:', this.selectedShape);
      console.log('Object parameters:', this.objectParams);
      
      let body;
      
      switch (this.selectedShape) {
        case 'circle':
          body = Matter.Bodies.circle(x, y, 20, this.getBodyOptions());
          break;
        
        case 'rectangle':
          body = Matter.Bodies.rectangle(x, y, 40, 40, this.getBodyOptions());
          break;
        
        case 'triangle':
          body = Matter.Bodies.polygon(x, y, 3, 25, this.getBodyOptions());
          break;
        
        case 'pentagon':
          body = Matter.Bodies.polygon(x, y, 5, 20, this.getBodyOptions());
          break;
      }
      
      console.log('Created body:', body);
      
      if (body) {
        // 设置物体质量
        Matter.Body.setMass(body, this.objectParams.mass * 10);
        console.log('Set mass to:', body.mass);
        
        // 直接设置初始速度（增加速度以观察明显运动）
        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 50,
          y: (Math.random() - 0.5) * 50
        });
        console.log('Set initial velocity:', body.velocity);
        
        // 确保物体受重力影响
        body.gravityScale = 1;
        console.log('Set gravity scale to:', body.gravityScale);
        
        // 设置适当的摩擦力
        body.friction = this.objectParams.friction;
        body.frictionAir = 0.001;
        body.frictionStatic = 0.1;
        console.log('Set friction properties:', {
          friction: body.friction,
          frictionAir: body.frictionAir,
          frictionStatic: body.frictionStatic
        });
        
        // 调整物体的初始位置，确保在画布内
        Matter.Body.setPosition(body, {
          x: Math.max(50, Math.min(this.$refs.canvas.clientWidth - 50, x)),
          y: Math.max(50, Math.min(this.$refs.canvas.clientHeight - 50, y))
        });
        console.log('Set initial position to:', body.position);
        
        Matter.World.add(this.world, body);
        console.log('Added body to world');
        
        this.objects.push(body);
        console.log('Added body to objects array');
        
        // 验证物体是否在世界中
        const isInWorld = this.world.bodies.includes(body);
        console.log('Body is in world:', isInWorld);
        
        // 添加调试信息
        console.log('物体已添加到世界中:', body);
        console.log('世界中物体数量:', this.world.bodies.length);
        console.log('物体的重力设置:', body.gravityScale);
        console.log('物体的质量:', body.mass);
        console.log('物体的初始速度:', body.velocity);
        console.log('物体的初始加速度:', body.acceleration);
        console.log('物体的摩擦力:', body.friction);
        console.log('物体的空气摩擦力:', body.frictionAir);
        console.log('物体的静摩擦力:', body.frictionStatic);
        console.log('物体已添加到世界中:', body);
        console.log('世界中物体数量:', this.objects.length);
        console.log('重力设置:', this.world.gravity);
        console.log('物体质量:', body.mass);
        console.log('物体初始速度:', body.velocity);
        console.log('物体位置:', body.position);
        console.log('物体加速度:', body.acceleration);
        
        // 手动计算物体应该受到的重力
        const expectedGravity = {
          x: this.world.gravity.x * body.mass,
          y: this.world.gravity.y * body.mass
        };
        console.log('物体应该受到的重力:', expectedGravity);
        
        // 检查物体的受力情况
        console.log('物体的受力情况:', body.force);
        console.log('物体的初始位置:', body.position);
        console.log('画布尺寸:', { width: this.$refs.canvas.clientWidth, height: this.$refs.canvas.clientHeight });
        console.log('物理引擎状态:', this.engine);
        
        // 实时跟踪物体的运动状态
        setInterval(() => {
          if (this.world.bodies.includes(body)) {
            console.log('物体当前位置:', body.position);
            console.log('物体当前速度:', body.velocity);
            console.log('物体当前加速度:', body.acceleration);
            console.log('物体当前受力:', body.force);
            console.log('物体是否在世界中:', this.world.bodies.includes(body));
          } else {
            console.log('物体已不在世界中');
          }
        }, 1000);
      } else {
        console.error('Failed to create body for shape:', this.selectedShape);
      }
    },
    
    getBodyOptions() {
      return {
        friction: this.objectParams.friction,
        restitution: this.objectParams.restitution,
        inertia: this.objectParams.inertia,
        render: {
          fillStyle: this.getRandomColor(),
          strokeStyle: '#fff',
          lineWidth: 2
        }
      };
    },
    
    getRandomColor() {
      const colors = ['#e94560', '#1f8a70', '#b31312', '#fca311', '#1982c4', '#6a4c93', '#ff595e', '#ffca3a', '#8ac926', '#1982c4'];
      return colors[Math.floor(Math.random() * colors.length)];
    },
    
    createRandomObjects() {
      const width = this.$refs.canvas.clientWidth;
      const height = this.$refs.canvas.clientHeight;
      
      for (let i = 0; i < 30; i++) {
        const x = Math.random() * (width - 100) + 50;
        const y = Math.random() * (height - 100) + 50;
        
        const shapes = ['circle', 'rectangle', 'triangle', 'pentagon'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        let body;
        
        switch (shape) {
          case 'circle':
            body = Matter.Bodies.circle(x, y, 15 + Math.random() * 15, {
              mass: (0.5 + Math.random() * 2) * 10, // 增加质量
              friction: 0.05 + Math.random() * 0.2,
              restitution: 0.3 + Math.random() * 0.5,
              inertia: 0.3 + Math.random() * 0.5,
              render: {
                fillStyle: this.getRandomColor(),
                strokeStyle: '#fff',
                lineWidth: 2
              }
            });
            break;
          
          case 'rectangle':
            body = Matter.Bodies.rectangle(x, y, 30 + Math.random() * 20, 30 + Math.random() * 20, {
              mass: (0.5 + Math.random() * 2) * 10, // 增加质量
              friction: 0.05 + Math.random() * 0.2,
              restitution: 0.3 + Math.random() * 0.5,
              inertia: 0.3 + Math.random() * 0.5,
              render: {
                fillStyle: this.getRandomColor(),
                strokeStyle: '#fff',
                lineWidth: 2
              }
            });
            break;
          
          case 'triangle':
            body = Matter.Bodies.polygon(x, y, 3, 15 + Math.random() * 15, {
              mass: (0.5 + Math.random() * 2) * 10, // 增加质量
              friction: 0.05 + Math.random() * 0.2,
              restitution: 0.3 + Math.random() * 0.5,
              inertia: 0.3 + Math.random() * 0.5,
              render: {
                fillStyle: this.getRandomColor(),
                strokeStyle: '#fff',
                lineWidth: 2
              }
            });
            break;
          
          case 'pentagon':
            body = Matter.Bodies.polygon(x, y, 5, 12 + Math.random() * 12, {
              mass: (0.5 + Math.random() * 2) * 10, // 增加质量
              friction: 0.05 + Math.random() * 0.2,
              restitution: 0.3 + Math.random() * 0.5,
              inertia: 0.3 + Math.random() * 0.5,
              render: {
                fillStyle: this.getRandomColor(),
                strokeStyle: '#fff',
                lineWidth: 2
              }
            });
            break;
        }
        
        if (body) {
          // 添加随机初始推力
          Matter.Body.applyForce(body, body.position, {
            x: (Math.random() - 0.5) * 1000, // 大幅增加初始推力
            y: (Math.random() - 0.5) * 1000
          });
          
          Matter.World.add(this.world, body);
          this.objects.push(body);
          
          // 添加调试信息
          console.log('随机物体已添加到世界中:', body);
          console.log('世界中物体数量:', this.objects.length);
          console.log('重力设置:', this.world.gravity);
          console.log('物体质量:', body.mass);
          console.log('物体初始速度:', body.velocity);
          console.log('物体位置:', body.position);
          console.log('物体加速度:', body.acceleration);
        }
      }
    },
    
    createChain() {
      const width = this.$refs.canvas.clientWidth;
      const y = 100;
      
      const chain = [];
      
      for (let i = 0; i < 5; i++) {
        const x = width / 2 - 60 + i * 30;
        const body = Matter.Bodies.rectangle(x, y, 25, 25, {
          mass: 1,
          friction: 0.1,
          restitution: 0.5,
          render: {
            fillStyle: this.getRandomColor(),
            strokeStyle: '#fff',
            lineWidth: 2
          }
        });
        
        chain.push(body);
        Matter.World.add(this.world, body);
        this.objects.push(body);
        
        if (i > 0) {
          // 创建铰链连接
          const constraint = Matter.Constraint.create({
            bodyA: chain[i - 1],
            bodyB: chain[i],
            pointA: { x: 12.5, y: 0 },
            pointB: { x: -12.5, y: 0 },
            stiffness: 0.8,
            render: {
              visible: true,
              strokeStyle: '#fff',
              lineWidth: 2
            }
          });
          
          Matter.World.add(this.world, constraint);
        }
      }
      
      // 将第一个物体固定
      const fixedConstraint = Matter.Constraint.create({
        bodyA: chain[0],
        pointB: { x: width / 2 - 60, y: y },
        stiffness: 1,
        render: {
          visible: false
        }
      });
      
      Matter.World.add(this.world, fixedConstraint);
    },
    
    createSpring() {
      const width = this.$refs.canvas.clientWidth;
      
      // 创建固定点
      const fixedPoint = Matter.Bodies.circle(width / 2, 50, 5, {
        isStatic: true,
        render: {
          fillStyle: '#fff'
        }
      });
      
      // 创建小球
      const ball = Matter.Bodies.circle(width / 2 + 100, 100, 20, {
        mass: 1,
        friction: 0.05,
        restitution: 0.8,
        render: {
          fillStyle: '#e94560',
          strokeStyle: '#fff',
          lineWidth: 2
        }
      });
      
      // 创建弹簧连接
      const spring = Matter.Constraint.create({
        bodyA: fixedPoint,
        bodyB: ball,
        stiffness: 0.1,
        damping: 0.01,
        render: {
          visible: true,
          strokeStyle: '#fff',
          lineWidth: 2
        }
      });
      
      Matter.World.add(this.world, [fixedPoint, ball, spring]);
      this.objects.push(ball);
    },
    
    applyMouseRepulsion() {
      if (!this.mouse.position.x || !this.mouse.position.y) return;
      
      const mouseX = this.mouse.position.x;
      const mouseY = this.mouse.position.y;
      
      Matter.Composite.allBodies(this.world).forEach(body => {
        if (body.isStatic) return;
        
        const dx = body.position.x - mouseX;
        const dy = body.position.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = this.mouseRepulsion / (distance * distance + 1);
          const angle = Math.atan2(dy, dx);
          
          Matter.Body.applyForce(body, body.position, {
            x: Math.cos(angle) * force,
            y: Math.sin(angle) * force
          });
        }
      });
    },
    
    startSimulation() {
      if (!this.engine) {
        this.initPhysics();
      } else {
        // 启动引擎
        Matter.Engine.run(this.engine);
        
        // 启动渲染器
        Matter.Render.run(this.render);
        
        // 设置状态
        this.isStarted = true;
        this.isPaused = false;
        
        this.showNotification('模拟已开始', 'success');
      }
    },
    
    toggleSimulation() {
      if (!this.isStarted) return;
      
      this.isPaused = !this.isPaused;
      
      if (this.isPaused) {
        Matter.Engine.stop(this.engine);
        Matter.Render.stop(this.render);
        this.showNotification('模拟已暂停', 'info');
      } else {
        Matter.Engine.run(this.engine);
        Matter.Render.run(this.render);
        this.showNotification('模拟已继续', 'info');
      }
    },
    

    
    resetSimulation() {
      // 停止引擎和渲染器
      if (this.engine) {
        Matter.Engine.stop(this.engine);
        Matter.Render.stop(this.render);
      }
      
      // 清除所有物体
      Matter.World.clear(this.world, true);
      this.objects = [];
      
      // 重新创建边界
      this.createBoundaries();
      
      // 重新启动模拟
      this.startSimulation();
    },
    
    cleanup() {
      // 停止更新循环
      if (this.updateLoopId) {
        cancelAnimationFrame(this.updateLoopId);
        this.updateLoopId = null;
      }
      
      // 清除事件监听
      window.removeEventListener('resize', this.handleResize);
      this.$refs.canvas.removeEventListener('click', this.createObject);
      
      // 销毁渲染器
      Matter.Render.destroy(this.render);
      
      // 清理内存
      this.engine = null;
      this.render = null;
      this.world = null;
      this.mouse = null;
      this.mouseConstraint = null;
    }
  },
  watch: {
    gravityAngle(newValue) {
      const radians = newValue * Math.PI / 180;
      const magnitude = Math.abs(this.gravity.y);
      this.gravity.x = Math.cos(radians) * magnitude;
      this.gravity.y = Math.sin(radians) * magnitude;
    },
    gravity: {
      handler(newValue) {
        if (this.world) {
          this.world.gravity.x = newValue.x;
          this.world.gravity.y = newValue.y;
        }
      },
      deep: true
    }
  }
};
</script>

<style scoped>
.physics-sandbox {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
}

.controls {
  width: 250px;
  padding: 10px;
  background-color: #16213e;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 15px;
  overflow-y: auto;
}

.control-group {
  display: flex;
  align-items: center;
  gap: 5px;
}

.physics-canvas {
  flex: 1;
  height: 100%;
  background-color: #1a1a2e;
}

.control-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.control-group label {
  font-weight: bold;
  color: #e94560;
}
.control-group input[type="range"] {
  width: 100%;
  height: 6px;
  background: #0f3460;
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;
}

.control-group input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #e94560;
  border-radius: 50%;
  cursor: pointer;
}

.control-group input[type="range"]::-moz-range-thumb {
    width: 16px;
    height: 16px;
    background: #e94560;
    border-radius: 50%;
    cursor: pointer;
    border: none;
  }

  .control-group select {
    padding: 8px;
    background: #0f3460;
    color: #fff;
    border: 1px solid #e94560;
    border-radius: 4px;
    font-size: 14px;
  }

  .control-group span {
    color: #fca311;
    font-weight: bold;
    text-align: right;
  }

  .control-group .btn {
    padding: 8px 12px;
    margin-right: 5px;
    margin-bottom: 5px;
    border: none;
    border-radius: 4px;
    color: #fff;
    font-size: 12px;
    cursor: pointer;
    transition: background 0.3s;
  }

  .control-group .btn-primary {
    background: #1982c4;
  }

  .control-group .btn-primary:hover {
    background: #1565c0;
  }

  .control-group .btn-danger {
    background: #e94560;
  }

  .control-group .btn-danger:hover {
    background: #b31312;
  }

  .control-group .btn-success {
    background: #1f8a70;
  }

  .control-group .btn-success:hover {
    background: #155d4c;
  }

  .control-group .btn-info {
    background: #6a4c93;
  }

  .control-group .btn-info:hover {
    background: #553c8b;
  }

  .control-group .btn-warning {
    background: #fca311;
    color: #1a1a2e;
  }

  .control-group .btn-warning:hover {
    background: #ff8c00;
  }

  .physics-canvas {
    flex: 1;
    height: 100%;
    cursor: crosshair;
  }

  /* 滚动条样式 */
  .controls::-webkit-scrollbar {
    width: 8px;
  }

  .controls::-webkit-scrollbar-track {
    background: #0f3460;
    border-radius: 4px;
  }

  .controls::-webkit-scrollbar-thumb {
    background: #e94560;
    border-radius: 4px;
  }

  .controls::-webkit-scrollbar-thumb:hover {
    background: #b31312;
  }
</style>