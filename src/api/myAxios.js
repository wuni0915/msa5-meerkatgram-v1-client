import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const myAxios = axios.create({
  // Axios 호풀 시, url 가장 앞에 내가 설정한 값을 접두사로 붙인다.
  baseURL: import.meta.env.VITE_API_SERVER_URL,
  //백엔드 주소가 들어감
// 헤더 셋팅
  headers: {
    'Content-Type': 'application/json'
  },
  // 리퀘스트 보낼때 이 양식으로 보낼거다 라고 하는것
  withCredentials: true,
  // false로 되어있으면 민감 정보 안옴. 트루로 해야 로그인 판별이 가능
  //크로스 도메인(서로 다른 도메인)에 요청을 보낼 때,
  //credential 정보를 담아서 보낼지 여부를 설정
  //credential 정보: Cookies, Header Authorzation
  //포트 번호가 다르면 서로 다른 도메인 취급 당함
})
//새로운 액시오스 인스턴스를 생성함 (우리용으로)

//Request Intercepter
myAxios.interceptors.request.use((config) => {
    const authStore = useAuthStore();

    // TODO: 액세스 토큰이 만료 될 시, API 서버로의 요청이 모두 401 에러가 발생한다.
    //  - 새로고침으로 해결은 되나, 유저의 편의성을 위해서 추후 처리 필요

    
    //액세스 토큰이 있으면 Header의 Authorization 에 Baerer 토큰을 셋팅
    if(authStore.accessToken){
      config.headers.Authorization = `Bearer${authStore.accessToken}`;
    }
    return config;
});

export default myAxios;
