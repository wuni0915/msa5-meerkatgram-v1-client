<script setup>

import { onBeforeMount } from 'vue';
import myAxios from '../../api/myAxios';
import { useRoute } from 'vue-router';
import { ref } from 'vue';
import { dateFormaToYYYYMMDDHHmm } from '../../utils/dateFormatter';
import loadFailedImg from '../../assets/common/load-failed.png'

// useRoute() : 현재 활성화 된 라우트 정보를 가져올 때 사용
// useRouter() : 페이지 이동과 같은 네비게이션을 제어할 때 사용
const route = useRoute();
//페이지 전환과 관련되 ㄴ처리 = 유즈 라우터
//패스 정보, 접속한 도메인 정보와 같은 메타데이터 정보 이용시 유즈라우트
const post = ref(null);


/**
 * 작성자 정보 (게시글, 댓글 공용)
 * @typedef {Object} Author
 * @property {number} id
 * @property {string} nickname
 * @property {string} profile
 */

/**
 * 댓글 정보
 * @typedef {Object} Comment
 * @property {number} id
 * @property {Author} author
 * @property {string} content
 * @property {string} createdAt
 */

/**
 * 게시글(payload) 정보
 * @typedef {Object} Post
 * @property {number} id
 * @property {string} content
 * @property {string | null} image - 이미지가 없을 수도 있다면 null 허용
 * @property {Author} author
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {number} likeCount
 * @property {boolean} liked
 * @property {Comment[]} comments
 */

/** @type {import('vue').Ref<Post | null>} */

//-----------------------
//라이프 사이클 훅스
//-----------------------
onBeforeMount(async ()=>{
  try{
    const id = route.params.id;
    //라우터.js에서 설정 해둔것임.
    const response = await myAxios.get(`/api/posts/${id}`);
    post.value = response.data.payload;
  } catch(error){
    console.log(error)
  }
});

// Component를 생성 할 때의 흐름
// 1. 해당 컴포넌트의 script를 먼저 읽고 준비한다.
// 2. mount 를 하기 위한 template을 먼저 읽고 mount할 준비를 한다.
  // 2-1. 온비포마운트()`라이프 사이클 훅`이 있다면, 해당 훅을 실행 한다. (없으면 통과)
//3. 해당 템플릿을 마운트함 

const handleLoadImageError = (e) => {
  e.target.onerror = null; //대체 이미지도 실패 할 경우 무한 루프 방지
  e.target.src = loadFailedImg;
}
</script>


<template>
  <main class="page">
    <div v-if="post">
      <article class="post-detail">
        <div class="post-image">
          <img :src="post.image || loadFailedImg" alt="게시글 이미지" @error="handleLoadImageError">
          <!-- 템플릿을 읽어올때 마운트 하기전에 널이라서 에러가 나는데 리렌더링 처리가 되어서 화면이 나오긴 함 -->
        </div>
        <div class="post-body">
          <div class="post-meta">
            <div class="author-box">
              <img :src="post.author.profile" alt="" class="avatar">
              <div>
                <span class="post-author">{{ post.author.nickname }}</span>
                <span class="post-data">{{ dateFormaToYYYYMMDDHHmm(post.createdAt) }}</span>
              </div>
            </div>  
            <div class="post-action">
              <div class="like">
                <button class="btn btn-icon">
                  <span class="icon" :class="post.liked ? 'icon-heart' : 'icon-heart-outline'"></span>
                </button>
                <span>{{ post.likeCount }}</span>
              </div>
              <button class="btn btn-icon">
                <span class="icon icon-trash"></span>
              </button>
            </div>
          </div>
          <p class="post-content">{{ post.content }}</p>
            <!-- TODO : 코멘트 추가 후 구현하기 -->
        </div>
      </article>
    </div>
  </main>
</template>


<style scoped>
.post-detail {
  display: grid;
  gap: var(--space-4);
}
.post-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.post-author {
  font-weight: 700;
  margin-right: var(--space-2);
}
.post-date {
  font-size: var(--font-size-small);
  color: var(--color-text-sub);
}
.post-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.post-content {
  margin: 0;
  white-space: pre-wrap;
}
.like {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-weight: 700;
}
.like-on {
  color: var(--color-accent);
}
.author-box {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}


/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-detail {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: var(--space-5);
  }
}
</style>

