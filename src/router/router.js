import { createRouter, createWebHistory } from "vue-router";
import CustomError from "../pages/errors/CustomError.vue";
import PostIndex from "../pages/posts/PostIndex.vue";
import Login from "../pages/auth/Login.vue";
import SignUp from "../pages/users/SignUp.vue";
import PostShow from "../pages/posts/PostShow.vue";

const routes = [
      {
        path: '/', 
        redirect: '/posts'
        // 'path'로 설정된 경로로 이동 할 때, 'redairect'에 설정된 경로로 재연결 시켜주는 속성
    },
    //------------------------
    //인증 관련
    //------------------------
    { path: '/login',
      component: Login,
    },
    //------------------------
    //유저관련
    //------------------------
    {
      path: '/sign-up',
      component: SignUp,
    },
    //------------------------
    //게시글 관련
    //------------------------
    {
        path: '/posts', // 라우팅 경로 설정
        component:  PostIndex, // 해당 경로로 이동할 때 렌더링할 컴포넌트 지정
    },
    {
      path: '/posts/:id',
      component: PostShow,
    },
    //세그먼트 파라미터 쓰려면 콜론으로 시작해야댐
        //------------------------
    //에러 관련
    //------------------------
    {
        path: '/errors',
        component: CustomError,
    },
];

// 라우터 인스턴스 생성 (고정!!!!!)
const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
