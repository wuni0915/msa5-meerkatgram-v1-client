<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { ref, watch } from 'vue';
import signUpValidator from '../../utils/validator/domain/user/signUpValidator';
import myAxios from '../../api/myAxios';

const router = useRouter();

const selectedFile = ref(null);
const previewProfile = ref(null);
const signUpForm = ref({
  email: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  profile: '',
})

const errors = ref({
  email: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  profile: '',
});

const handleChangeProfile = (e) => {
  if(e.target?.files && e.target.files.length > 0) {
    selectedFile.value = e.target.files[0];
  } else {
    selectedFile.value = null;
  }
}

const handleSubmit = async ()=>{
  // 유효성 검사
  errors.value.email = signUpValidator.email(signUpForm.value.email);
  errors.value.password = signUpValidator.password(signUpForm.value.password);
  errors.value.confirmPassword = signUpValidator.confirmPassword(signUpForm.value.password,signUpForm.value.confirmPassword);
  errors.value.nickname = signUpValidator.nickname(signUpForm.value.nickname);
  errors.value.profile = signUpValidator.profile(selectedFile.value);

  //값만 차있는 애들만 가져오면 됨
  //에러즈의 밸류를 전달, 요소들 전달임
  //errors안에 있는것들의 값들만 모아서 배열로 만든다.
  //some: 하나라도 값이 있으면 트루 , 모든게 없어야 false가 됨
  if(Object.values(errors.value).some(val => val)){
    return;
  }

  //API 호출 처리 속행
  try {
    //form데이터 생성
    const formData = new FormData();
    formData.append('file', selectedFile.value);

    // Axios config 셋팅
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    };
    //파일 업로드 처리
    const response = await myAxios.post('/api/files/users/profiles', formData, config);
    signUpForm.value.profile = response.data.payload.fileUrl;
  }catch (error){

    console.error('프로필 업로드 api 에러', error);
  }
  //파일 옵로드는 멀티파트 어쩌고로 보내야댐 근데 axios는 json형식으로 설정해놨음.
  //모듈화를 해두면 좋다.

  //회원가입 API 호출
  try{
    await myAxios.post('/api/users/sign-up', signUpForm.value);
    alert('회원가입에 성공했습니다.');
    router.replace('/login');
  }catch(error){
    console.error('회원가입 API 에러', error);
    
  }
}

//파일 변경 감시자
watch(selectedFile, () => {
  if(previewProfile.value){
    URL.revokeObjectURL(previewProfile.value);
    //메모리에 저장된 기존에 생성된 URL을 해체(메모리 누수 현상 방지)
    //유저가 여러번 프로필을 바꾸면 사이트가 점점 버벅이는 그런것. 기존 URL해제를 시켜줘야함
  }
  //파일 객체를 브라우저에서 접근 가능한 임시 URL로 변환
  previewProfile.value = selectedFile.value ? URL.createObjectURL(selectedFile.value) : null;
});

</script>

<template>
  <main class="page page-narrow stack">
    <h2 class="hero-logo">Meerkatgram</h2>
    <form class="form" novalidate @submit.prevent="handleSubmit">
      <div class="field">
        <label for="email" class="field-label">이메일</label>
        <input class="input" type="email" id="email" placeholder="user@example.com" v-model="signUpForm.email">
        <p class="msg-error" v-if="errors.email">{{ errors.email }}</p>
      </div>
      <div class="field">
        <label for="password" class="field-label">비밀번호</label>
        <input class="input" type="password" id="password" placeholder="비밀번호" v-model="signUpForm.password">
        <p class="msg-error" v-if="errors.password">{{ errors.password }}</p>
      </div>
      <div class="field">
        <label for="confirmPassword" class="field-label">비밀번호</label>
        <input class="input" type="password" id="confirmPassword" placeholder="비밀번호 확인" v-model="signUpForm.confirmPassword">
        <p class="msg-error" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</p>
      </div>
      <div class="field">
        <label for="nickname" class="field-label">닉네임</label>
        <input class="input" type="text" id="nickname" placeholder="닉네임" v-model="signUpForm.nickname">
        <p class="msg-error" v-if="errors.nickname">{{ errors.nickname }}</p>
      </div>
      <div class="field">
        <label for="profile" class="field-label">프로필 이미지</label>
        <input type="file" id="profile" accept="image/*" @change="handleChangeProfile">
        <p class="msg-error" v-if="errors.profile">{{ errors.profile }}</p>
      </div>
      <div class="profile-preview" v-if="selectedFile">
        <img :src="previewProfile" alt="프로필 이미지 미리보기" class="avatar avatar-lg">
      </div>
      <button class="btn btn-block" type="submit">회원가입</button>
    </form>
    <p class="link-row">이미 계정이 있으신가요? <RouterLink to="/login">로그인</RouterLink> </p>
  </main>
</template>
