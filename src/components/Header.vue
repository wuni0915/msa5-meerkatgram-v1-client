<script setup>
import { RouterLink, useRouter } from 'vue-router';


const router = useRouter();

const redirectLogin = () => {
  router.push('/login');
  //기존 url을 히스토리 스택에 추가하고 해당 url로 이동
} //함수 선언식 > 중복 불가

const redirectSignUp = () => {
  router.push('/sign-up')
}
// function redirectionLogin (){} 함수 정의식 > 문제가 중복이름으로 선언이 가능.
</script>

<template>
    <header class="header">
      <RouterLink class="logo" to="/">Meerkatgram</RouterLink>
      <!-- <a class="logo" href="/">Meerkatgram</a> -->
        <div class="header-actions">
            <button class="btn btn-small btn-outline" @click="redirectLogin()">로그인</button>
            <button class="btn btn-small" @click="redirectSignUp()">회원가입</button>
        </div>
    </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--width-wide);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.logo {
  font-size: 22px;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: -0.02em;
}

.header-actions {
  display: flex;
  gap: var(--space-2);
}
</style>
