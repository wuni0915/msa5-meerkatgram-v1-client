import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, //개발용 내장 서버 포트 고정 되도록이면 73-79사이로 적기
    stringPort: true, //포트가 이미 사용중이면 다른 포트로 자동 변경하지 않고 에러 발생
  }
})
