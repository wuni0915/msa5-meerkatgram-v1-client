<script setup>
import { onBeforeMount, ref } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios';

const posts = ref([]);
const nextPage = ref(0); //페이지 번호
const hasNext = ref(true);// 다음페이지가 있는지 없는지 하기
//빈 배열이 올거임. 초기값 설정. 포스트(아이디, 이미지)를 담는 용도로 만듦

const getPagination = async() =>{
  try{
    const params = {
      page: nextPage.value,
    };
    const response = await myAxios.get('/api/posts', {params});
    //쿼리 파라미터를 만드렁줌 ?변수명 = n (밸류)
    //베이스 유알엘을 설정해두지 않으면 프론트엔드 기본 서버를 가져와 설정한다? 
    posts.value.push(...response.data.payload.posts);
    //스프레드 문법. 빈 배열로 해놔서 푸시가 가능한거임. 널로 해놨으면 고장남 널에서 푸시 접근이되기때문.
    nextPage.value = response.data.payload.page + 1;
    // 페이지와 포스트와 헤즈넥스트 값을 가져옴
    hasNext.value = response.data.payload.hasNext;
    //****대입 연산자 잘보기~~대입 연산자는 곧 대체임**** */

    console.log(response);

  }catch(error){
    console.error(error)
  }

};
//---------------------------------------------
//라이프 사이클 훅스
//---------------------------------------------
onBeforeMount(getPagination);


</script>

<template>
  <main class="page">

    <div class="post-grid">
      <div v-for="post in posts " :key="post.id">
        <!-- in 반복돌릴 배열 반드기 key도 같이 작성 필요 -->
        <RouterLink class="post-thumb" :to="`/posts/${post.id}`"> 
          <img :src="post.image" alt="">
        </RouterLink>
      </div>
    </div>
    <div class="more">
      <button class="btn btn-outline" @click="getPagination()" v-if="hasNext">더보기</button>
    </div>
  </main>
  <!-- main으로 감싼 이유 제일 큰건 스타일 전파 때문 -->
</template>

<style scoped>

.post-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-2);
}
.post-thumb {
  display: block;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
}
.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--color-surface);
}
.more {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-3);
  }
}
</style>
