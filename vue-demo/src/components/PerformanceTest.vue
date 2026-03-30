<template>
  <el-card class="test-card" shadow="hover">
    <template #header>
      <h2>{{ title }}</h2>
    </template>

    <div class="test-controls">
      <el-input-number
        v-model="inputValue"
        :min="min"
        :max="max"
        :step="step"
        :controls="true"
        size="large"
      />
      <el-button
        type="primary"
        size="large"
        :loading="testing"
        @click="runTest"
        :icon="testing ? '' : 'VideoPlay'"
      >
        {{ testing ? '测试中...' : '运行测试' }}
      </el-button>
    </div>

    <div v-if="results" class="results">
      <el-row :gutter="20">
        <el-col :xs="24" :sm="8">
          <div class="result-box rust-result">
            <div class="result-label">🦀 Rust WASM</div>
            <div class="result-value">{{ results.rustTime.toFixed(2) }} ms</div>
            <div class="result-detail">结果: {{ results.rustResult }}</div>
          </div>
        </el-col>

        <el-col :xs="24" :sm="8">
          <div class="result-box js-result">
            <div class="result-label">📜 JavaScript</div>
            <div class="result-value">{{ results.jsTime.toFixed(2) }} ms</div>
            <div class="result-detail">结果: {{ results.jsResult }}</div>
          </div>
        </el-col>

        <el-col :xs="24" :sm="8">
          <div class="result-box comparison-result">
            <div class="result-label">⚡ 性能对比</div>
            <div class="result-value">{{ speedup.toFixed(2) }}x</div>
            <div class="result-detail">{{ winner }} 更快</div>
            <div class="winner">
              <el-tag :type="winner === 'Rust' ? 'success' : 'warning'" size="large">
                {{ winner === 'Rust' ? '🏆 Rust 获胜!' : '🏆 JS 获胜!' }}
              </el-tag>
            </div>
          </div>
        </el-col>
      </el-row>

      <!-- 性能图表 -->
      <div class="chart-container">
        <el-progress
          :percentage="rustPercentage"
          :color="'#e53e3e'"
          :stroke-width="24"
        >
          <span class="progress-label">Rust: {{ results.rustTime.toFixed(2) }}ms</span>
        </el-progress>
        <el-progress
          :percentage="jsPercentage"
          :color="'#ecc94b'"
          :stroke-width="24"
        >
          <span class="progress-label">JS: {{ results.jsTime.toFixed(2) }}ms</span>
        </el-progress>
      </div>
    </div>

    <el-empty v-else description="点击运行测试按钮开始性能对比" :image-size="100" />
  </el-card>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  defaultValue: {
    type: Number,
    required: true
  },
  min: {
    type: Number,
    required: true
  },
  max: {
    type: Number,
    required: true
  },
  step: {
    type: Number,
    default: 1
  },
  unit: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['run'])

const inputValue = ref(props.defaultValue)
const results = ref(null)
const testing = ref(false)

const speedup = computed(() => {
  if (!results.value) return 0
  return results.value.jsTime / results.value.rustTime
})

const winner = computed(() => {
  if (!results.value) return ''
  return results.value.rustTime < results.value.jsTime ? 'Rust' : 'JavaScript'
})

const rustPercentage = computed(() => {
  if (!results.value) return 0
  const max = Math.max(results.value.rustTime, results.value.jsTime)
  return (results.value.rustTime / max) * 100
})

const jsPercentage = computed(() => {
  if (!results.value) return 0
  const max = Math.max(results.value.rustTime, results.value.jsTime)
  return (results.value.jsTime / max) * 100
})

async function runTest() {
  testing.value = true
  results.value = null

  try {
    // 等待一小会儿，让 UI 更新
    await new Promise(resolve => setTimeout(resolve, 100))

    const testResults = emit('run', inputValue.value)
    results.value = testResults

    ElMessage.success({
      message: `测试完成！${winner.value} 快 ${speedup.value.toFixed(2)} 倍`,
      duration: 3000
    })
  } catch (error) {
    ElMessage.error('测试失败: ' + error.message)
    console.error('测试错误:', error)
  } finally {
    testing.value = false
  }
}
</script>

<style scoped>
.test-card {
  margin-bottom: 25px;
  background: white;
  border-radius: 15px;
}

.test-card :deep(.el-card__header) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 15px 15px 0 0;
}

.test-card h2 {
  margin: 0;
  font-size: 1.5rem;
}

.test-controls {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
}

.results {
  margin-top: 20px;
}

.result-box {
  padding: 20px;
  border-radius: 10px;
  border-left: 5px solid;
  margin-bottom: 20px;
  text-align: center;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.rust-result {
  background: #fff5f5;
  border-color: #e53e3e;
}

.js-result {
  background: #fffbeb;
  border-color: #ecc94b;
}

.comparison-result {
  background: #f0fff4;
  border-color: #38a169;
}

.result-label {
  font-weight: bold;
  margin-bottom: 10px;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #666;
}

.result-value {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.result-detail {
  color: #666;
  font-size: 0.95rem;
}

.winner {
  margin-top: 15px;
}

.chart-container {
  margin-top: 30px;
  padding: 20px;
  background: #f7fafc;
  border-radius: 10px;
}

.chart-container :deep(.el-progress) {
  margin-bottom: 20px;
}

.progress-label {
  font-weight: bold;
  font-size: 14px;
}

@media (max-width: 768px) {
  .test-controls {
    flex-direction: column;
    align-items: stretch;
  }

  .test-controls :deep(.el-input-number),
  .test-controls :deep(.el-button) {
    width: 100%;
  }

  .result-box {
    margin-bottom: 15px;
  }

  .result-value {
    font-size: 1.5rem;
  }
}
</style>

