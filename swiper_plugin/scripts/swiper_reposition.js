const best = document.querySelector('.best_swiper');
const season = document.querySelectorAll('.season_wrap .swiper')
const season_title = document.querySelectorAll('.season_wrap . tap_title a');
console.log(best, season, season_title);

//Swiper 연결
const nikiSwiper = new Swiper(season[0],{
    slidesPerView:2,// 모바일에서 보이는 갯수
    spaceBetween:20,
    breakpoints:{
        640:{}, //640 이상일 때
        768:{
            slidesPerView:3,
        }, //768 이상일 때
        1024:{
            slidesPerView:4,
        },//1024 이상일 때
    }
})
const bestSwiper = new Swiper(best, {
    // 반응형 Swiper 제작 시 모바일 부터 계산하면서 시작 
    slidesPerView:2,// 모바일에서 보이는 갯수
    spaceBetween:20, 
    navigation:{
        nextEl:'.best_wrap .contents .next',
        prevEl:'.best_wrap .contents .prev',
    },
    // 반응형 옵션 breakpoints (사용자의 디바이스 너비 기준)
    // 반응형 너비(평균값) 640 / 768 / 1024 _ 디자인에 따라 수정, 추가 가능
    breakpoints:{
        640:{}, //640 이상일 때
        768:{
            slidesPerView:3,
        }, //768 이상일 때
        1024:{
            slidesPerView:4,
        },//1024 이상일 때
    },
})

// Tap 제목 클릭 시 관련 내용 JS
// 1. 컨버스 숨기기
season[1].style.display = 'none';
// 2. 컨버스 탭 제목 클릭 (active 변경) - > 컨버스 보이기, 나이키 숨기기
season_title[1].addEventListener('click',function(){
    season[1].style.display - 'block';
})
// 3. 나이키 탭 제목 클릭 (active변경) -> 컨버스 숨기기, 나이키 보이기
season_ti