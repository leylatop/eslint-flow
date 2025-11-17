import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  { 
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'], 
    plugins: { js }, 
    extends: ['js/recommended'], 
    languageOptions: { globals: globals.browser },
    rules: {
      'quotes': [ 'error', 'single'], // 使用单引号
      'semi': [ 2, 'never'], // 禁用分号结尾
      'comma-spacing': [ 'error', { before: false, after: true } ], // 逗号后面添加空格，前面不加空格
      'arrow-spacing': [ 'error', { before: true, after: true } ], // 箭头函数前面添加空格，后面添加空格
      'camelcase': [ 'error', { properties: 'never', ignoreDestructuring: false } ], // 强制使用驼峰命名
      'eqeqeq': [ 'error', 'always', { null: 'ignore' } ], // 强制使用全等运算符
      'comma-dangle': [ 'error', { arrays: 'never', objects: 'never', imports: 'never', exports: 'never', functions: 'never' } ], // 禁止在数组、对象、导入、导出、函数后面添加逗号
      'indent': [ 'error', 2, { // 强制使用2个空格缩进
        SwitchCase: 1, // switch语句后面添加空格
        VariableDeclarator: 1, // 变量声明后面添加空格
        outerIIFEBody: 1, // 外层IIFE体后面添加空格
        MemberExpression: 1, // 成员表达式后面添加空格
        FunctionDeclaration: { parameters: 1, body: 1 }, // 函数声明后面添加1个空格
        FunctionExpression: { parameters: 1, body: 1 }, // 函数表达式后面添加1个空格
        CallExpression: { arguments: 1 }, // 调用表达式后面添加1个空格
        ArrayExpression: 1, // 数组表达式后面添加1个空格
        ObjectExpression: 1, // 对象表达式后面添加1个空格
        ImportDeclaration: 1, // 导入声明后面添加1个空格
        flatTernaryExpressions: false, // 扁平三元表达式后面添加1个空格
        ignoreComments: false // 忽略注释
      } ],
      'key-spacing': [ 'error', { beforeColon: false, afterColon: true } ], // 强制使用冒号后面添加空格，前面不加空格
      'keyword-spacing': [ 'error', { before: true, after: true } ] // 强制使用关键字后面添加空格，前面不加空格
    }
  },
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended
])
