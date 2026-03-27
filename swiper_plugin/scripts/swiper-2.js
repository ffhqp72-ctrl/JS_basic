const heroBnr = document.querySelector('.hero_bnr');
const barBg = document.querySelector('.bar_bg');
const bestItem = document.querySelector('.best_swiper');
const newItem = document.querySelector('new_swiper')
console.log(heroBnr, barBg);

const bestSwiper = new Swiper(beseItem,{
    slidesPerview:3.5, 
    spaceBetween:20
    // 슬라이드 한 번에 전환 되는 개수
    slidesPerGroup :2, 
    loop:true,
    autoplay:{delay:2000,},
    centeredslides:ture
    
}
)

const newSwiper = new Swiper (newItem,{
    slidesPerview:4.5,
    spaceBetween:20
})

const heroSwiper = new Swiper(heroBnr, {
    autoplay:{delay:3000,},
    loop:true,
    pagination:{
        el:'.hero_bnr .pg',
        tyep:'fraction',
        renderFraction:function(current, )
    },
})

