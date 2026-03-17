// 증감연산자 ++, --
let x = 5; // x 변수 생성 -> 숫자 5를 x 대입
let y = ++x;  // y 변수생성 -> 1증가한 x를 대입
// let y = x++; // y변수 생성 -> x대입 -> x를 1증가
// ++ -> 1증가
// -- -> 1감소
console.log(x,y);

let a;
let b;
let c;
let d;
// 변수만 생성하고 값이 정의 안된 상태 (undfined)
a = 1;
b = 2;
c = 3;
d = 4;
// console.log(`a=${a}, b=${b}, c=${c}, d=${d}`); //a=1, b=5 템플릿 문자열
/* ++, -- */
// a = d++;
a = d++;
c = --b;
console.log(`a=${a}, b=${b}, c=${c}, d=${d}`)


let num1 = 10;
let num2 = 20;
let num3 = 30;
let num4 = 40;

num1++;
num2--;
num3++;
num4--;
// 대입 연산자가 없으면 증감 연산자 앞뒤 의미 없음
// num1 =11 ,num2 =19 , num3 =31 , num4 =39

num1 = ++num2; // 1 = 20, 2 = 20
num2 = num1++; // 1 = 21 2 = 20  // ++, -- 가 뒤에 붙으면 없다고 생각 num2=num1 이랑 같음
// num1 21= ,num2 =20 , num3 =31 , num4 =39

num3 = num1+num2;
num4 = ++num3;
// num1 =21 ,num2 =20 , num3 =42 , num4 =42

num1 = ++num3 + 10;
num2 = --num4 + 1;
// num1 =53 ,num2 =42 , num3 =43 , num4 =41
console.log(num1, num2, num3, num4);

// --------------------- 증감연산자 + 질문 답변 함수
// let num = Number(prompt ('구입 수량을 입력하세요.')); // const는 변경 할 수 없음 -> let 변경 
// let num011 Number('1');
let plus = ++num1;
let result = `1+1 행사로 총 구입수량은 ${plus}개 입니다.`
console.log(result);

// const num = prompt ('구입 수량을 입력하세요.')
// const result = Number(num);
// let plus = num++;
// let result = `1+1 행사로 총 구입수량1은 ${plus}개 입니다.`
// console.log(result);

// --------------- 복합대입연산자
// 증감연산자는 1증감 처리 시 사용
// 복합대입연산자는 1이상 큰 숫자를 -,*,/,% 등에 활용
// 복합대입연산자는 새로운값이 아닌 기존값을 활용해서 추가 대입
// 키 140 -> 145
let height = 140;
// height = height + 5;
height += 5; // 위와 뜻 동일 (코드 간결화)

// ------------------------- 복합대입연산자 예제
// 용돈 기입장 앱
// 기존에 지갑에 있는 돈 + 이번달에 받은 용돈 = 결과
let wallet = 10000;
let month = Number(prompt('이번 달 용돈 얼마 받았나요?'));
wallet += month;
let total = `용돈을 더해서 총 ${wallet}원이 되었습니다`;
console.log(total);

let gimbob = 2000;
let ice = 3000;
let cookie = 4000;
wallet -= (gimbob + ice + cookie);
let total 
result = `총 구입비는 ${total.toLocalString()}원, 남은돈 ${}원`


