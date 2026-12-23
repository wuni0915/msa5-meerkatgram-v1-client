import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, //개발용 내장 서버 포트 고정 되도록이면 73-79사이로 적기
    stringPort: true, //포트가 이미 사용중이면 다른 포트로 자동 변경하지 않고 에러 발생
    proxy: {
      //proxy를 설정할 경우, axios 처리에서 Backend의 Origin을 명확하게 설정하면 안된다.
      // **(Proxy가 동작하려면 브라우저가 현재 열린 프론트엔드 개발 서버로 요청을 보내야 해당 요청을 가로채서 동작)**
      // url의 path부분이 '/api'로 시작하는 요청에 대해서 프록시 서버를 거쳐서 요청을 보내겠다. 패스의 프리픽스임
      '/api' : {
        // 특수기호같은게 들어가면 문자열로 만들어야함
        target: 'http://localhost:8080', //request를 보낼 대상 서버 origin
        changeOrigin: true, //request의 header부분에 host 속성의 값을 'target'으로 변경
        secure: false, // SSL 인증서 검증 무시
      }
    }
  }
})
