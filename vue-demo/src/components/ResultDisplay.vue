<template>
  <div class="result-display">
    <el-row :gutter="10">
      <el-col :span="8">
        <el-card class="result-card rust-card" shadow="never">
          <div class="result-label">
            <el-icon><Cpu /></el-icon>
            Rust WASM
          </div>
          <div class="result-value">{{ results.rustTime.toFixed(2) }} ms</div>
          <div class="result-detail">{{ results.rustResult }}</div>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="result-card js-card" shadow="never">
          <div class="result-label">
            <el-icon><Document /></el-icon>
            JavaScript
          </div>
          <div class="result-value">{{ results.jsTime.toFixed(2) }} ms</div>
          <div class="result-detail">{{ results.jsResult }}</div>
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="result-card compare-card" shadow="never">
          <div class="result-label">
            <el-icon><Lightning /></el-icon>
            性能对比
          </div>
          <div class="result-value">{{ speedup }}x</div>
          <div class="result-detail">
            <el-tag :type="winner === 'Rust' ? 'success' : 'warning'" size="large">
              {{ winner === 'Rust' ? '🏆 Rust 获胜' : '🏆 JS 获胜' }}
            </el-tag>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Cpu, Document, Lightning } from '@element-plus/icons-vue'

const props = defineProps({
  results: {
    type: Object,
    required: true
  }
})

const speedup = computed(() => {
  const ratio = props.results.jsTime / props.results.rustTime
  return ratio.toFixed(2)
})

const winner = computed(() => {
  return props.results.rustTime < props.results.jsTime ? 'Rust' : 'JavaScript'
})
</script>

<style scoped>
.result-display {
  width: 100%;
}

.result-card {
  text-align: center;
  padding: 15px 5px;
  border-radius: 8px;
}

.rust-card {
  background: linear-gradient(135deg, #fff5f5 0%, #ffe5e5 100%);
  border-left: 4px solid #f56c6c;
}

.js-card {
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
  border-left: 4px solid #e6a23c;
}

.compare-card {
  background: linear-gradient(135deg, #f0fff4 0%, #d1fae5 100%);
  border-left: 4px solid #67c23a;
}

.result-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-weight: bold;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 10px;
  color: #666;
}

.result-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.result-detail {
  font-size: 13px;
  color: #666;
}

@media (max-width: 768px) {
  .result-value {
    font-size: 18px;
  }
  
  .result-label {
    font-size: 10px;
  }
}
</style>

