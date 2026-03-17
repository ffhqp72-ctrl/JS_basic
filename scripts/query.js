//query.js
//tag : header, nav, ul, li, a
//class : gnb, lnb

//변수 생성 태그 5개, 클래스 2개
const headTag = document.querySelector('header');
const navTag = document.querySelector('nav');
const ulTag = document.querySelectorAll('ul');
const liTag = document.querySelectorAll('.gnb > li');
const liTag2 = document.querySelectorAll('.gnb > li li');

const gnbA = document.querySelectorAll('.gnb > li > a'); //2
const lnbA = document.querySelectorAll('.lnb > li > a'); //3
const gnb = document.querySelector('.gnb');
const lnb = document.querySelector('.lnb');


//콘솔확인(오류 조기 확인)

console.log(headTag, navTag, ulTag[0], ulTag[1], liTag[1], liTag2);

// ---------------------- 함수 기초 활용
// function 함수명(매개변수) {반복실행명렁어}함수호출 ();
// 1. 할인율 계산기
// (100-할인율) / 100
// (100-5) / 100 = 0.95
// 판매가 * 0.95
let disCount = '';

// disCountfunc(24990);
// disCountfunc(85100);
console.log(disCountfunc(24900));
alert(disCountfunc(85100));

function disCountfunc(price) {
    disCount = `5%할인 : ${price * 0.95}원, `;
    disCount += `10%할인 : ${price * 0.9}원, `;
    disCount += `20%할인 : ${price * 0.8}원, `;
    disCount += `30%할인 : ${price * 0.7}원, `;
    // console.log(disCount);
    return disCount; // 함수 밖으로 discount 값만 내보낸다 (함수 호출할 때)
}// 함수의 결과 값은 다ㅡ양한 함수로 실행할 수 있어야하기때문에 함수 내부에서 실행함수를 정하는 것이 아닌 리턴으로 값만 내보내고 함수밖에서 실행함수를 정한다.
