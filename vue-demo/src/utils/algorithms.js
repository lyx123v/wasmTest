// JavaScript 算法实现

/**
 * 斐波那契数列（递归）
 */
export function fibonacci(n) {
  if (n <= 1) return n
  return fibonacci(n - 1) + fibonacci(n - 2)
}

/**
 * 斐波那契数列（迭代）
 */
export function fibonacciIterative(n) {
  if (n === 0) return 0
  let prev = 0
  let curr = 1
  for (let i = 1; i < n; i++) {
    const next = prev + curr
    prev = curr
    curr = next
  }
  return curr
}

/**
 * 判断是否为质数
 */
export function isPrime(n) {
  if (n < 2) return false
  if (n === 2) return true
  if (n % 2 === 0) return false
  const limit = Math.sqrt(n)
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false
  }
  return true
}

/**
 * 计算指定范围内的质数数量
 */
export function countPrimes(max) {
  let count = 0
  for (let i = 2; i <= max; i++) {
    if (isPrime(i)) count++
  }
  return count
}

/**
 * 矩阵乘法
 */
export function matrixMultiply(size) {
  const a = Array(size).fill(0).map(() => Array(size).fill(1.0))
  const b = Array(size).fill(0).map(() => Array(size).fill(2.0))
  const c = Array(size).fill(0).map(() => Array(size).fill(0.0))

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      for (let k = 0; k < size; k++) {
        c[i][j] += a[i][k] * b[k][j]
      }
    }
  }
  return c[0][0]
}

/**
 * 蒙特卡洛方法估算π
 */
export function estimatePi(iterations) {
  let insideCircle = 0
  let seed = 12345

  for (let i = 0; i < iterations; i++) {
    seed = (seed * 1103515245 + 12345) % (2 ** 31)
    const x = (seed % 10000) / 10000.0

    seed = (seed * 1103515245 + 12345) % (2 ** 31)
    const y = (seed % 10000) / 10000.0

    if (x * x + y * y <= 1.0) {
      insideCircle++
    }
  }

  return 4.0 * insideCircle / iterations
}
