# 제이쿼리
* 자바스크립트를 이용한 HTML 동적처리를 좀더 쉽게 해주는 라이브러리 언어 제이쿼리
* `<title></title>` 태그 다음 위치에 **CDN 주소 연결 필수** https://cdnjs.com/libraries/jquery
## 제이쿼리 기본 문법
* `$()` 제이쿼리 기본 선언법
* `$('.클래스명')`
* `$('#아이디명')`
* `$('태그명')`
* `''` 따옴표 안 CSS선택자처럼 원하는 대상 작성 가능
* `$('대상').show();` 대상 보이기
* `$('대상').hide();` 대상 숨기기
* `$('대상').css('속성','값');` CSS 적용하기
* `$('대상').removeClass();` class 제거하기(괄호 비우면 모든 클래스제거)
* `$('대상').addClass('추가클래스명');` class 적용하기
# 자바스크립트 26.03.06

## 피연산자가 숫자로만 이뤄졌을때 -> 산술 연산자
a + b  (더하기)
a - b  (빼기)
a * b  (곱하기)
a / b  (나누기)
a % b  (나머지) - 왼쪽의 연산자를 오른쪽 피연산자로 나눈 나머지이다.
a ** b  (거듭제곱)

* 계산할 수 없는 경우는 'NaN'이 노출 됨

*객체. 메서드(); -> 객체를 메서드 방법으로 실행함
*객체.속성.메서드();

## 함수 종류
* `prompt('질문')` : 질문 답변 창 띄우는 함수 
    * `input` 태그로 입력 받는 사용자 입력 값도 모두 문자로           처리
    * 쇼핑몰의 수량 `input`도 문자로 기본적으로 인식 됨 
* `Number(숫자로 변환하고 싶은 데이터 또는 함수)`


 ## 복합 대입 연산자 : 코드의 간결함을 위해 사용
연산자 |  예시  |  예시 뜻 |  풀이
 +=   | a+=b  | a = a+b | 기존 a 값에 b를 더하여 a에 대입한다
 -=   | a-=b  | a = a-b | 기존 a 값에 b를 빼서 a에 대입한다
 *=   | a*=b  | a = a*b | 기존 a 값에 b를 곱해서 a에 대입한다
 /=   | a/=b  | a = a/b | 기존 a 값에 b를 나눠서 a에 대입한다
 %=   | a%=b  | a = a%b | 기존 a 값에 b를 나눈 나머지 값을 a에 대입한다

 toLocalString() -> 숫자를 특정 국가에 맞게 문자열로 바꿔주는 함수 (대소문자 구분 주의)

# 함수
## 1. 내장함수
* js 내에 정의 된 명령어
<!-- (아래) 윈도우 생략가능 -->
* `prompt()`, `log()` 등..
* `window.print();` 인쇄창 실행
* `window.confirm();` 확인/취소 창 실행
* `window.location.href();` 다른 경로 이동
* `window.open();` 새창열기
* `window.alert();`경고 메세지 띄우기

## 2. 사용자정의함수
* `function 함수명(매개변수) {반복 프로그래밍}`
* 함수실행 : `함수명(매개변수);`
    * 함수실행은 해당 함수 준비 `{}` 밖에서 해야한다!
### 2-1. 매개변수
* 반복되는 함수프로그래밍 안 데이터가 반복될때마다 달라질때 
* 데이터의 반복개수만 생각해선 안되고 반복데이터가 같은지, 다른지를 판단해서 매개변수 수를 체크해야한다.
    * `5x4=(5*4), 5x5=(5*5), 5x6=(5*6)` 5가 두번 반복되지만 값이 같으므로 매개변수는 1개
    *`function 함수명(매개변수생성){매개변수대입받는위치}`
    * `함수명(매개변수에 값을 대입하는 위치);`
## 3. 콜백함수 (함수 종류 (X), 사용방법(o))
* 함수준비A : `function A (매개변수) {반복프로그래밍}`
* 함수준비B : `function B (매개변수) {반복프로그래밍}`
    * 함수B를 함수 A가 실행되는 조건 기준 B를 실행하고싶다
    * `function A (매개변수) {B();}`
    * `A();` // A가 실행 되면 A안에 B가 함께 실행 된다.
## DOM 요소 선택하기
* DOM이란? HTML태그부터 태그 안 텍스트, 공백 노드 포함하는 요소
1. `get~`
* 실제 프로그래밍 이용시 `query~` 위주로 사용하나 레거시 코드 또는 코드 벤치마킹 등 사용 시 이해와 활용을 돕기 위해 간단히 알면 좋은 DOM 선택방식
    * `getElementByTagName`
        * `const 변수명 = document.getElementByTagName('');`
        * `변수명[index];`
    * `getElementByClassName`
        * `const 변수명 = document.getElementByClassName('');`
        * `변수명[index];`
    * `getElementById`
        * `const 변수명 = document.getElementById('');`
        * `변수명;`// 아이디는 단 1개이므로 인덱스 표기 x
2. `query~`
    * `querySelector`
        * `const 변수명 = document.querySeletor('태그명');`
        * `const 변수명 = document.querySeletor('.클래스명');`
        * `const 변수명 = document.querySeletor('#아이디명');`
        * `const 변수명 = document.querySeletor('대상:nth-child(1)');`
        * `const 변수명 = document.querySeletor('부모요소 > 자식요소');`
        * css와 유사하게 `()`안 선택자를 작성할 수 있는 ES6 이후 DOM선택함수
        * 태그, 클래스 대상은 실제 HTML에 2개이상 존재하더라도 위->아래 읽는 순서 기준 가장 먼저 인식 되는 대상이 변수에 저장됨
    * `querySelectorAll`
        * `const 변수명 = document.querySelectorAll('2개이상 존재하는 태그명');`
        * `const 변수명 = document.querySelectorAll('2개이상 존재하는 클래스명');`
        * 아이디에는 사용하지 않고 태그 또는 클래스가 같은 부모 요소 안 2개이상 존재 시 해당 요소들을 필요에 따라 모두 선택해야할때 ALL 키워드를 함께 사용한다.
        * `변수명[index];` get ~ 선택방식과 동일하게 인덱스로 2개 이상의 대상 구분 필요

## DOM + 이벤트 연결
1. `<태그 on이벤트="실행함수();"></태그>`
    * `<button onclick="alert();">`
    * 장점) 태그에 바로 이벤트를 작성할 수 있어서 간편함.
    * 단점) 태그에 내부스크립트로 작성된거라 반복 등 활용 불가능
    내부에서만 제한적 사용
2. `DOM변수.addEventListener('이벤트', 실행함수());`
    * `btn.addEventListener('click',function(){alert();});`
    * `btn.addEventListener('click',func1);`

    ## Swiper Custom function
    1. `renderFraction:funtion(){}`
        * pagination:{} 안에 작성해야함.
        * type:'fraction`일 때 사용 가능
        * `const 변수명 = new Swiper(적용대상, {`
            `el:'적용대상', `
            `type:'fraction',`
            `renderFraction:function(current, total){`
                `let 변수 = <태그 class=${매개변수}><태그>`
                `return 변수;`
            }`
        `})`

## 슬라이드 변경 시 실행 되는 Custom 함수 `on:{}`
* `new Swiper(대상, {옵션})`
1. `init:function(){}`
    * 슬라이드가 처음 시작할 때 실행 되는 함수
    * `on:{ init:function(){}, },`
2. `slideChangeTransition

## 클래스 적용/해체 함수
1. `요소.classList.add('적용클래스명');`
2. `요소.classList.remove('삭제클래스명');`