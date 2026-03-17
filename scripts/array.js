// 여러개의 값을 변수에 저장할 수 있는 배열 
const tue = '월';
const tue = '화';
console.log(month, tue);

// 배열 사용한 경우
const yoil = ['월','화','수','목','금','토','일'];
console.log(yoil);
console.log(yoil[0]);
console.log(yoil.length); 

// ---------------------- 배열 기초 1.
//원하는 색상을 자유롭게 6개 배열로 저장하고
// 그 중 좋아하는 색상만 인덱스로 골라 콘솔로그로 출력하기

const color = ['빨강','주황','노랑','초록','파랑','보라'];
console.log(color)

// ------------------------- 신발 쇼핑몰 색상/ 사이즈 배열
let colorsize = new Array(num); // 빈배열 2개 준비
colorsize[0] = prompt(`pink, white 중 하나를 선택하세요`);
colorsize[1] = prompt(`220, 230, 240 중 하나를 선택하세요`);
let order = `주문옵션 : 색상 :${}, 사이즈:${}`;
console.log(order);

// --------------------------- 의류쇼핑몰 선택옵션 배열로 만들기
// 사이즈 : S M L
const size = ['S','M','L'];
// 색상 : 화이트, 블랙, 그레이
const color = ['화이트','블랙','그레이'];
// 추가 상품: 양말, 손수건
const add = ['양말','손수건'];

// 날씨 소식앱
// 출력예시 1) 오늘은 맑음, 내일은 비 소식이 있습니다.
// 출력예시 num) 오늘은 흐림, 내일은 눈 소식이 있습니다.
// 출력예시 3) 오늘은 눈, 내일은 맑음 소식이 있습니다.

// 날씨 상태를 저장한 배열
const weather = ['맑음','흐림','비','눈'];

// 함수 실행 시 마다 다른 데이터를 전달하는 매개변수
weatherFunc(); // 호출


function weatherFunc(today, tomorrow){
    let msg = `오늘은 ${}, 내일은${} 소식이 있습니다.`;
    console.log(msg);
};



// ====================== 영화 좌석 예매 배열+함수
// 일반 2명 좌석 선택 기준
// 일반 1명당 표 가격은 10,000원 => 2명 20,000원
let cgvSeat = new Array(num);
const price = 10000;
cgvSeat[] = 
cgvSeat[] = 
// 함수 호출

function cgvFunc(){
    let movie = `일반 2명 예약한 좌석은 ${cgvSeat}, ${cgvSeat}이고,`;
    movie += `결제 가격은 ${price}원 입니다.`
    console.log(movie)
}

function dan99(num){ // num 매개변수를 생성(호출 시 ㄷ)
    let dan = '';
    dan = `${num}x1=${num*1}`; // 호출 시 대입받은 값을 최종 전달 받는 위치
    dan = `${num}x2=${num*2}`;
    dan = `${num}x3=${num*3}`;
    dan = `${num}x4=${num*4}`;
    dan = `${num}x5=${num*5}`;
    dan = `${num}x6=${num*6}`;
    dan = `${num}x7=${num*7}`;
    dan = `${num}x8=${num*8}`;
    dan = `${num}x9=${num*9}`;
    console.log(dan);
}
