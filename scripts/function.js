
// function 함수명(){재사용 문법}

// 내장함수 : 이미 만들어져있는 함수
// 사용자 정의함수 : 내장함수 만으로 원하는 기능을 구현할 수 없을때 직접 만들어서 쓰는 도구 
// 콜백 함수 : 함수를 특정 조건에 따라 실행

// 함수의 종류
// function -> 함수 선언 시 함주라는 것을 나타내는 키워드
// 함수이름 - > 개발자가 만든 함수의 의미있는 이름
// 전달인자 -> 매개변수, 인수 등 여러가지 용어를 사용하낟. 함수 내에 데이터를 전달하는 변수명
// 중괄호 _{} -> 함수 영역의 시작과 끝을 나타내며 반복적인 실행 내용을 저장한다

function story1(){}

function story2(){
    let b = '부모는 먹을 것이 없어'
    b += '계모가 아이들을 숲에 버리자고 제안한다.'
    console.log(b);
}

// 반복 함수 실행(함수 밖)
story1()
story2()

// 키오스크 함수
function kiosk(){
    let cafe = '주문하기';
    cafe += '커피 메뉴 창 실행';
    cafe += '장바구니 커피 담기';
    cafe += '결제하기';
    cafe += '결제 방식 선택 창 실행';
    cafe += '결제 완료';
    cafe += '영수증 출력 메세지';
    cafe += '주문완료';
    console.log(cafe);
}
kiosk(); // 함수 선언 밖 함수 실행

// 260312
// ----------------- 사용자 정의 함수 기초 연습
// ----------------- 지역(블록)/전역 스코프 개념 포함
// 스코프란? 변수가 접근 가능한 영역 위치

fun1(); // 함수 호출
let num2 = 20; // 블록스코프 밖(전역 스코프) 전역 변수 생성
// console.log(`num1+num2=${num1+num2}`);
//num1은 지역 변수 이므로 전역 변수 위치에서 사용불가 (오류)

//함수 준비
function fun1(){// 블록 스코프 시작
    let num1 = 10; // let 지역 변수
    console.log(`num1 : ${num1}`); // 지역 변수 출력
    console.log(`num1+num2=${num1+num2}`);
    //(위)콘솔 주의사항 : num2 전역변수의 생성위치가 함수호출보다 위에 있어야함.
} // 블록 스코프 종료

//변수 
let x = 1;
let y; // 전역변수, 값x undefined
let z; // 전역변수, 값x undefined
console.log(x, y, z); 
// 함수 호출

func_z(); //1+undefined NaN == Not a Number 약자

// 함수 준비
function func_z(){
    let z = 5;
    console.log(x+y); // 11
}
function func_y(){
    let y = 10;
    console.log(x+y+z); // 16
}

// -------------------------------- 지역 & 전역 스코프 연습문제2.
// 최종목표 )A방 간식 : 초코파이, B방 간식 : 초코파이


// 변수
let snack = ;

// 함수 호출
roomA();

// 함수 준비
function roomA(){
    let snack = '초코파이';
    console.log{`A방에서 먹는 간식 : ${snack}`}
}
function roomB(){
    console.log{`B방에서 먹는 간식 : ${snack}`}
}

// 변수
let wallet = '동전'; // 전역 변수

// 함수호출
bank(); // 결과는?
console.log(`wallet : ${wallet}`); // 결과는?

// 함수준비
function bank(){
    let wallet = '지폐';
    console.log(`wallet : ${wallet}`);
}

// ----------------------------- 함수 내 
// 함수가 반복될때마다 데이터를 바꾸고 싶을 때 매개변수가 필요하다.
// 오늘의 급식 메뉴 (학생이 요청하면 급식 메뉴 호출)


// ------------------------------ 매개변수 활용 함수 응용2.
//헨젤과 그레텔의 집찾는 재료 찾아주기

function house(){
    let story ='';
    story += `헨젤은 ${}를(을) 떨어뜨리면서 숲으로 갔습니다.`
    story += `계모가 떠나고`
    story += `헨젤은 ${}를(을)따라서 집으로 돌아갔습니다.`
    console.log(story);
}

function coffee (menu, num){
    console.log(`${menu} ${num}잔 주문완료`);
    let order = menu;
    menu += `아메리카노`
    menu += `카페라떼`
}

cart ('한라봉 3kg', 25900);
cart ('치아바타 샌드위치', 11880,2);

function cart(product,price,num=1){
    let item = '';
    item += `상품명 :${product}`;
    item += `가격 :${price.toLocaleString('ko-kr')}원`
    item += `수량 :${num}개`
    console.log(item);
}


function kiosk(){
    let menu ='';
    item += `카페라떼 : ${}`
    oder += `${menu} ${num}잔 주문 완료 되었습니다.`
    console.log(story);
}

// 카페메뉴 배열
con