/* tslint:disable */
/* eslint-disable */
/**
 * 矩阵乘法（简单版本）
 */
export function matrix_multiply(size: number): number;
/**
 * 判断是否为质数
 */
export function is_prime(n: number): boolean;
/**
 * 计算指定范围内的所有质数
 */
export function count_primes(max: number): number;
/**
 * 字符串处理：统计字符频率
 */
export function count_chars(text: string): number;
/**
 * 计算数组总和
 */
export function sum_array(arr: Float64Array): number;
/**
 * 冒泡排序（用于性能对比）
 */
export function bubble_sort(arr: Int32Array): void;
/**
 * 计算斐波那契数列（递归版本）- 用于性能测试
 */
export function fibonacci(n: number): bigint;
/**
 * 计算斐波那契数列（迭代版本）- 更高效
 */
export function fibonacci_iterative(n: number): bigint;
/**
 * 复杂计算：蒙特卡洛方法估算π
 */
export function estimate_pi(iterations: number): number;
export function main(): void;
/**
 * 计算阶乘
 */
export function factorial(n: number): bigint;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
  readonly memory: WebAssembly.Memory;
  readonly bubble_sort: (a: number, b: number, c: any) => void;
  readonly count_chars: (a: number, b: number) => number;
  readonly count_primes: (a: number) => number;
  readonly estimate_pi: (a: number) => number;
  readonly factorial: (a: number) => bigint;
  readonly fibonacci: (a: number) => bigint;
  readonly fibonacci_iterative: (a: number) => bigint;
  readonly is_prime: (a: number) => number;
  readonly main: () => void;
  readonly matrix_multiply: (a: number) => number;
  readonly sum_array: (a: number, b: number) => number;
  readonly __wbindgen_externrefs: WebAssembly.Table;
  readonly __wbindgen_malloc: (a: number, b: number) => number;
  readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
  readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;
/**
* Instantiates the given `module`, which can either be bytes or
* a precompiled `WebAssembly.Module`.
*
* @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
*
* @returns {InitOutput}
*/
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
* If `module_or_path` is {RequestInfo} or {URL}, makes a request and
* for everything else, calls `WebAssembly.instantiate` directly.
*
* @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
*
* @returns {Promise<InitOutput>}
*/
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
