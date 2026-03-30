use wasm_bindgen::prelude::*;

// 当wasm模块加载时调用
#[wasm_bindgen(start)]
pub fn main() {
    web_sys::console::log_1(&"Rust WASM 模块已加载!".into());
}

/// 计算斐波那契数列（递归版本）- 用于性能测试
#[wasm_bindgen]
pub fn fibonacci(n: u32) -> u64 {
    match n {
        0 => 0,
        1 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2),
    }
}

/// 计算斐波那契数列（迭代版本）- 更高效
#[wasm_bindgen]
pub fn fibonacci_iterative(n: u32) -> u64 {
    if n == 0 {
        return 0;
    }
    let mut prev = 0u64;
    let mut curr = 1u64;
    for _ in 1..n {
        let next = prev + curr;
        prev = curr;
        curr = next;
    }
    curr
}

/// 判断是否为质数
#[wasm_bindgen]
pub fn is_prime(n: u32) -> bool {
    if n < 2 {
        return false;
    }
    if n == 2 {
        return true;
    }
    if n % 2 == 0 {
        return false;
    }
    let limit = (n as f64).sqrt() as u32;
    for i in (3..=limit).step_by(2) {
        if n % i == 0 {
            return false;
        }
    }
    true
}

/// 计算指定范围内的所有质数
#[wasm_bindgen]
pub fn count_primes(max: u32) -> u32 {
    (2..=max).filter(|&n| is_prime(n)).count() as u32
}

/// 冒泡排序（用于性能对比）
#[wasm_bindgen]
pub fn bubble_sort(arr: &mut [i32]) {
    let len = arr.len();
    for i in 0..len {
        for j in 0..len - i - 1 {
            if arr[j] > arr[j + 1] {
                arr.swap(j, j + 1);
            }
        }
    }
}

/// 计算数组总和
#[wasm_bindgen]
pub fn sum_array(arr: &[f64]) -> f64 {
    arr.iter().sum()
}

/// 矩阵乘法（简单版本）
#[wasm_bindgen]
pub fn matrix_multiply(size: usize) -> f64 {
    let a = vec![vec![1.0; size]; size];
    let b = vec![vec![2.0; size]; size];
    let mut c = vec![vec![0.0; size]; size];

    for i in 0..size {
        for j in 0..size {
            for k in 0..size {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }

    // 返回结果的第一个元素作为验证
    c[0][0]
}

/// 字符串处理：统计字符频率
#[wasm_bindgen]
pub fn count_chars(text: &str) -> usize {
    let mut count = 0;
    for c in text.chars() {
        if c.is_alphanumeric() {
            count += 1;
        }
    }
    count
}

/// 计算阶乘
#[wasm_bindgen]
pub fn factorial(n: u32) -> u64 {
    match n {
        0 | 1 => 1,
        _ => {
            let mut result = 1u64;
            for i in 2..=n {
                result *= i as u64;
            }
            result
        }
    }
}

/// 复杂计算：蒙特卡洛方法估算π
#[wasm_bindgen]
pub fn estimate_pi(iterations: u32) -> f64 {
    let mut inside_circle = 0u32;

    // 简单的伪随机数生成器
    let mut seed = 12345u64;
    for _ in 0..iterations {
        // LCG随机数生成器
        seed = (seed.wrapping_mul(1103515245).wrapping_add(12345)) % (1u64 << 31);
        let x = (seed % 10000) as f64 / 10000.0;

        seed = (seed.wrapping_mul(1103515245).wrapping_add(12345)) % (1u64 << 31);
        let y = (seed % 10000) as f64 / 10000.0;

        if x * x + y * y <= 1.0 {
            inside_circle += 1;
        }
    }

    4.0 * (inside_circle as f64) / (iterations as f64)
}
