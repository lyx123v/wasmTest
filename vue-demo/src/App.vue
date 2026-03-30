<template>
  <div id="app">
    <el-container class="container">
      <!-- 头部 -->
      <el-header class="header">
        <h1>🦀 Rust WASM vs JavaScript 性能对比</h1>
        <p class="subtitle">基于 Vue3 + Element Plus 的性能测试平台</p>
      </el-header>

      <!-- 主体内容 -->
      <el-main class="main-content">
        <!-- 状态提示 -->
        <el-alert
          :title="wasmStatus.message"
          :type="wasmStatus.type"
          :closable="false"
          center
          show-icon
          class="status-alert"
        >
        </el-alert>

        <!-- 测试卡片 -->
        <el-row :gutter="20">
          <!-- 测试 1: 斐波那契数列 -->
          <el-col :xs="24" :sm="24" :md="12" :lg="12">
            <el-card class="test-card" shadow="hover">
              <template #header>
                <div class="card-header">
                  <el-icon :size="24"><TrendCharts /></el-icon>
                  <span>斐波那契数列（递归）</span>
                </div>
              </template>
              
              <el-form label-position="top">
                <el-form-item label="输入参数（建议: 35-42）">
                  <el-input-number 
                    v-model="tests.fibonacci.input" 
                    :min="1" 
                    :max="45"
                    :step="1"
                    controls-position="right"
                    class="full-width"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button 
                    type="primary" 
                    @click="runTest('fibonacci')"
                    :loading="tests.fibonacci.running"
                    :icon="VideoPlay"
                    class="full-width"
                  >
                    运行测试
                  </el-button>
                </el-form-item>
              </el-form>

              <div v-if="tests.fibonacci.results" class="results">
                <ResultDisplay :results="tests.fibonacci.results" />
              </div>
            </el-card>
          </el-col>

          <!-- 测试 2: 质数计算 -->
          <el-col :xs="24" :sm="24" :md="12" :lg="12">
            <el-card class="test-card" shadow="hover">
              <template #header>
                <div class="card-header">
                  <el-icon :size="24"><Histogram /></el-icon>
                  <span>质数计算</span>
                </div>
              </template>
              
              <el-form label-position="top">
                <el-form-item label="计算范围（建议: 100000）">
                  <el-input-number 
                    v-model="tests.primes.input" 
                    :min="1000" 
                    :max="1000000"
                    :step="10000"
                    controls-position="right"
                    class="full-width"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button 
                    type="primary" 
                    @click="runTest('primes')"
                    :loading="tests.primes.running"
                    :icon="VideoPlay"
                    class="full-width"
                  >
                    运行测试
                  </el-button>
                </el-form-item>
              </el-form>

              <div v-if="tests.primes.results" class="results">
                <ResultDisplay :results="tests.primes.results" />
              </div>
            </el-card>
          </el-col>

          <!-- 测试 3: 矩阵乘法 -->
          <el-col :xs="24" :sm="24" :md="12" :lg="12">
            <el-card class="test-card" shadow="hover">
              <template #header>
                <div class="card-header">
                  <el-icon :size="24"><Grid /></el-icon>
                  <span>矩阵乘法</span>
                </div>
              </template>
              
              <el-form label-position="top">
                <el-form-item label="矩阵大小（建议: 150-250）">
                  <el-input-number 
                    v-model="tests.matrix.input" 
                    :min="50" 
                    :max="500"
                    :step="10"
                    controls-position="right"
                    class="full-width"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button 
                    type="primary" 
                    @click="runTest('matrix')"
                    :loading="tests.matrix.running"
                    :icon="VideoPlay"
                    class="full-width"
                  >
                    运行测试
                  </el-button>
                </el-form-item>
              </el-form>

              <div v-if="tests.matrix.results" class="results">
                <ResultDisplay :results="tests.matrix.results" />
              </div>
            </el-card>
          </el-col>

          <!-- 测试 4: 蒙特卡洛估算π -->
          <el-col :xs="24" :sm="24" :md="12" :lg="12">
            <el-card class="test-card" shadow="hover">
              <template #header>
                <div class="card-header">
                  <el-icon :size="24"><CirclePlus /></el-icon>
                  <span>蒙特卡洛估算π</span>
                </div>
              </template>
              
              <el-form label-position="top">
                <el-form-item label="迭代次数（建议: 10000000）">
                  <el-input-number 
                    v-model="tests.pi.input" 
                    :min="100000" 
                    :max="50000000"
                    :step="1000000"
                    controls-position="right"
                    class="full-width"
                  />
                </el-form-item>
                <el-form-item>
                  <el-button 
                    type="primary" 
                    @click="runTest('pi')"
                    :loading="tests.pi.running"
                    :icon="VideoPlay"
                    class="full-width"
                  >
                    运行测试
                  </el-button>
                </el-form-item>
              </el-form>

              <div v-if="tests.pi.results" class="results">
                <ResultDisplay :results="tests.pi.results" />
              </div>
            </el-card>
          </el-col>
        </el-row>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { VideoPlay, TrendCharts, Histogram, Grid, CirclePlus } from '@element-plus/icons-vue'
import * as jsAlgorithms from './utils/algorithms.js'
import ResultDisplay from './components/ResultDisplay.vue'

// WASM 模块
let wasmModule = null

// WASM 加载状态
const wasmStatus = reactive({
  type: 'info',
  message: '正在加载 WASM 模块...'
})

// 测试配置
const tests = reactive({
  fibonacci: {
    input: 40,
    running: false,
    results: null
  },
  primes: {
    input: 100000,
    running: false,
    results: null
  },
  matrix: {
    input: 200,
    running: false,
    results: null
  },
  pi: {
    input: 10000000,
    running: false,
    results: null
  }
})

// 加载 WASM 模块
async function loadWasm() {
  try {
    const wasm = await import('../../pkg/rust_wasm_demo.js')
    await wasm.default()
    wasmModule = wasm
    wasmStatus.type = 'success'
    wasmStatus.message = '✅ WASM 模块加载成功！可以开始测试了'
    ElMessage.success('WASM 模块已就绪')
  } catch (error) {
    console.error('WASM 加载失败:', error)
    wasmStatus.type = 'error'
    wasmStatus.message = '❌ WASM 模块加载失败，仅显示 JavaScript 结果'
    ElMessage.error('WASM 加载失败: ' + error.message)
  }
}

// 运行测试
async function runTest(testName) {
  if (!wasmModule) {
    ElMessage.warning('WASM 模块未加载，无法进行对比测试')
    return
  }

  const test = tests[testName]
  test.running = true
  test.results = null

  try {
    let rustTime, jsTime, rustResult, jsResult

    switch (testName) {
      case 'fibonacci':
        // Rust WASM
        const rustStart1 = performance.now()
        rustResult = wasmModule.fibonacci(test.input)
        rustTime = performance.now() - rustStart1

        // JavaScript
        const jsStart1 = performance.now()
        jsResult = jsAlgorithms.fibonacci(test.input)
        jsTime = performance.now() - jsStart1

        test.results = {
          rustTime,
          jsTime,
          rustResult: rustResult.toString(),
          jsResult: jsResult.toString()
        }
        break

      case 'primes':
        // Rust WASM
        const rustStart2 = performance.now()
        rustResult = wasmModule.count_primes(test.input)
        rustTime = performance.now() - rustStart2

        // JavaScript
        const jsStart2 = performance.now()
        jsResult = jsAlgorithms.countPrimes(test.input)
        jsTime = performance.now() - jsStart2

        test.results = {
          rustTime,
          jsTime,
          rustResult: `${rustResult} 个质数`,
          jsResult: `${jsResult} 个质数`
        }
        break

      case 'matrix':
        // Rust WASM
        const rustStart3 = performance.now()
        rustResult = wasmModule.matrix_multiply(test.input)
        rustTime = performance.now() - rustStart3

        // JavaScript
        const jsStart3 = performance.now()
        jsResult = jsAlgorithms.matrixMultiply(test.input)
        jsTime = performance.now() - jsStart3

        test.results = {
          rustTime,
          jsTime,
          rustResult: rustResult.toFixed(2),
          jsResult: jsResult.toFixed(2)
        }
        break

      case 'pi':
        // Rust WASM
        const rustStart4 = performance.now()
        rustResult = wasmModule.estimate_pi(test.input)
        rustTime = performance.now() - rustStart4

        // JavaScript
        const jsStart4 = performance.now()
        jsResult = jsAlgorithms.estimatePi(test.input)
        jsTime = performance.now() - jsStart4

        test.results = {
          rustTime,
          jsTime,
          rustResult: `π ≈ ${rustResult.toFixed(6)}`,
          jsResult: `π ≈ ${jsResult.toFixed(6)}`
        }
        break
    }

    ElMessage.success('测试完成！')
  } catch (error) {
    console.error('测试失败:', error)
    ElMessage.error('测试失败: ' + error.message)
  } finally {
    test.running = false
  }
}

// 组件挂载时加载 WASM
onMounted(() => {
  loadWasm()
})
</script>

<style scoped>
#app {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  background: transparent;
}

.header {
  text-align: center;
  color: white;
  background: transparent;
  padding: 30px 0;
}

.header h1 {
  font-size: 2.5em;
  margin: 0 0 10px 0;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.subtitle {
  font-size: 1.2em;
  margin: 0;
  opacity: 0.9;
}

.main-content {
  padding: 20px 0;
}

.status-alert {
  margin-bottom: 30px;
  font-size: 16px;
  font-weight: bold;
}

.test-card {
  margin-bottom: 20px;
  border-radius: 12px;
  transition: transform 0.2s;
}

.test-card:hover {
  transform: translateY(-5px);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #667eea;
}

.full-width {
  width: 100%;
}

.results {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .header h1 {
    font-size: 1.8em;
  }
  
  .subtitle {
    font-size: 1em;
  }
}
</style>
