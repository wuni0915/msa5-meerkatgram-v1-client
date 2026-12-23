import { createRouter, createWebHistory } from "vue-router";
import CustomError from "../pages/errors/CustomError.vue";
import PostIndex from "../pages/posts/PostIndex.vue";
import Login from "../pages/auth/Login.vue";
import SignUp from "../pages/users/SignUp.vue";
import PostShow from "../pages/posts/PostShow.vue";
import { useAuthStore } from "../store/useAuthStore.js";

/***
 * 라우트의 접근 권한 정보 생성
 * @param {boolean} requiresAuth 반드시 로그인해야 열수 있는 화면인지 (true: 로그인 필요)
 * @param {boolean} isGuestOnly 반드시 로그인 하지 않아야 열 수 있는 화면인지 (true: 비로그인 전용)
 * @returns {{requiresAuth: boolean, isGuestOnly}} meta
 */
const createRouteMeta = (requiresAuth, isGuestOnly) => {
  return {
    requiresAuth,
    isGuestOnly
  }
}

const routes = [
      {
        path: '/', 
        redirect: '/posts',
        // 'path'로 설정된 경로로 이동 할 때, 'redairect'에 설정된 경로로 재연결 시켜주는 속성
        meta: createRouteMeta(false, false)
    },
    //------------------------
    //인증 관련
    //------------------------
    { path: '/login',
      component: Login,
      meta: createRouteMeta(false, true),

    },
    //------------------------
    //유저관련
    //------------------------
    {
      path: '/sign-up',
      component: SignUp,
      meta: createRouteMeta(false, true),

    },
    //------------------------
    //게시글 관련
    //------------------------
    {
        path: '/posts', // 라우팅 경로 설정
        component:  PostIndex, // 해당 경로로 이동할 때 렌더링할 컴포넌트 지정
        meta: createRouteMeta(false, false),

    },
    {
      path: '/posts/:id',
      component: PostShow,
      meta: createRouteMeta(true, false),
    },
    //세그먼트 파라미터 쓰려면 콜론으로 시작해야댐
    //------------------------
    //에러 관련
    //------------------------
    {
        path: '/errors',
        component: CustomError,
        meta: createRouteMeta(false, false),
    },
];

// 라우터 인스턴스 생성 (고정!!!!!)
const router = createRouter({
    history: createWebHistory(),
    routes,
});



// 네비게이션 가드: Vue Router에서 각 네비게이션들에 특정 로직을 실행하고 싶을 때/ 파라미터 고정임

router.beforeEach( async (to, from, next)=>{
  // authStore 가져오기
  const authStore = useAuthStore();
  // AccessToken(인증)이 없을떄 && 토큰 재발급 시도를 한번도 하지 않았을 때 -> 토큰 재발급 요청 시도
  if(!authStore.isLoggedIn && !authStore.isReissued){
  //토큰 재발급 처리가 실패해도 오류처리를 하지 않고, 비 로그인 상태로 후속 처리 진행
  await authStore.reissue();

}
  //인증이 필요한 페이지인데, 로그인이 안된 경우 -> 로그인 페이지로 이동
  if(to.meta.requiresAuth && !authStore.isLoggedIn){
    return next({
      path: '/login'
    })
  }

  
  //게스트만 접근 가능한 페이지인데, 로그인 중인 경우 -> 메인페이지로 이동
  if(to.meta.isGuestOnly && authStore.isLoggedIn){
    return next({
      path: '/'
    })

  }
  //나머지는 통과
  next();

});
//next: 다음 네비게이션 가드 처리를 실행하고 싶을떄 처리하는것.

export default router;
