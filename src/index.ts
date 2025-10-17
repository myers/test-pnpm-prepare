/**
 * Simple test package to reproduce pnpm prepare script bug
 * See: https://github.com/pnpm/pnpm/issues/8868
 */

export function hello(name: string): string {
  return `Hello, ${name}!`;
}

export function add(a: number, b: number): number {
  return a + b;
}

// Export a constant to verify build actually ran
export const BUILT_AT = new Date().toISOString();
