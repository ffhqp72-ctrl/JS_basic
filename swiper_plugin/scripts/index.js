// const heroBnr = document.querySelector('.hero_bnr')
// console.log(heroBnr);
// const heroSlide = new Swiper(heroBnr, {
//     //옵션:값,
//     //옵션:{옵션:값, 옵션:값,},
//     loop:true, /* 슬라이드 끝 -> 시작 반복 true or false */
//     direction:'vertical', /* 슬라이드 방향: horizontal(수평 - 기본값)/ vertical(수직) */
//     // 제자리 나타나기/사라지기 할때는 direcion 적용해제

//     effect:'flip', // fade, cube, flip -> 슬라이드 전환 애니메이션

    // mousewheel:true,
    // 자동재생
    autoplay:{
        delay:1000, // 1000 == 1초
        pauseOnMouseEnter:true, // 마우스가 올라오면 일시정지
        disableOnInteraction:true, // 마우스 상호작용 후에 멈출건지(true), 움직일건지(fales) 옵션
    }
});

// =============================
const heroBnrTwo =document.querySelector('.hero_bnr');
console.log(heroBnr);
const SlideBnr = new Swiper(heroBnrTwo,{
    loop:true,
});
