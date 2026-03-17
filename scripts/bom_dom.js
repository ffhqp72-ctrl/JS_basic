// 함수 기초 연습
function calc(num2){ // calc는 함수 이름임 , num2 매개변수 생성
    let num1 = 2;
    let total = num1 + num2;// num2 매개변수 받는 위치
    console.log(`total=>${total}`)
}
calc(1000); // 함수 호출

// 1400px / 4 - 20px
// 1025px / 3 - 20px
// 420px / 2 - 20px

// function width(num4){
//     let num3 = 20;
//     let total = (num4 / 4) - num3;
//     console.log(`total=>${total}px`)
// }

// width(1400);
// width(1025);


function widthCalc(width, num){
    let calc = (width - 20) / num;
    let total = `width:${calc}px`
    console.log(total);
}
widthCalc(1400, 4);
widthCalc(1024, 3);
widthCalc(420, 2);

// BOM 내장 함수 종류
// window.함수(); // window 최상위객체라 생략가능
// let bom1 = window.alert(`경고메세지`);

h1Tag[0].style.backgroundcolor = '#ff0';
h1Tag[0].style = '';

const titleCls = document.getElementsByClassName('title');
console.log(titleCls);

titleCls[1].style.borderBottom = '2px dashed #f00';

const txtId = document.getElementById('txt');
console.log(txtId);
txtId.style.


// ES6ver DOM
// title 클래스 잡기
const titleClsQ = document.querySelector();

// 아이디잡기
// 변수 생성 -> 스타일 적용



// 스타벅스 카테고리 / 테마 메뉴 JS 만들기
// 특정 목표 달성을 위한 절차적 순서 흐름 계획
// 초기 모습 - > 사용자의 동적 움직임에 따라 변화 되는 모습
// 1. 테마 내용 숨기기
// 숨기기(동작) 실행하려면 테마내용 (요소) 필요
// 변수
const theme = document.querySelector('.theme');
const themeTitle =document.querySelector('.teb_title a:nth:-child(2)') ;
// 변수 테스트 (에러 조기확인)
console.log(theme, themeTitle);
// 실행
theme.style.display = 'none';
// 2. 테마 제목 클릭
themeTitle.addEventListener('click', themeShow);

// 3. 카테고리 내용 숨기기, 테마 내용 보이기
function themeShow(){
    category.style.display = 'none';
    theme.style.display = 'block';
}
// 4. 카테고리 제목 클릭
themeTitle.addEventListener('click', categoryShow);
// 5. 카테고리 내용 보이기, 테마 내용 숨기기
function themeShow(){
    theme.style.display = 'none';
    category.style.display = 'block';
}
// 3. 
// 3. 
// 3. 
// 3. 