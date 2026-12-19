// Copyright (c) 2026 Jong Seo Im. All rights reserved.
/* 레슨 데이터: Java 기초, 객체지향, 컬렉션·예외, JDBC, MyBatis, Spring 핵심, REST API */
/* trace 단계에서 바뀐 변수만 적어도 누적된 변수 표를 만들어 주는 도우미 */
const TR=a=>{let c={};return a.map(s=>{if(s.v||s.d){c=Object.assign({},c,s.v||{});(s.d||[]).forEach(k=>delete c[k]);return {l:s.l,o:s.o,n:s.n,v:Object.assign({},c)}}return {l:s.l,o:s.o,n:s.n}})};

/* Java 기초 */
const L=[
{id:'j1',t:'변수와 타입',
 concept:['변수는 값을 담는 이름표 붙은 상자입니다. 상자의 종류(타입)를 먼저 정해야 합니다.','기본 타입(int, double, boolean 등)은 값 자체를, 참조 타입(String, 배열, 객체)은 값이 있는 위치(주소)를 저장합니다.','타입이 다른 값을 계산할 때는 형변환으로 맞춥니다. (double)처럼 괄호 안에 타입을 씁니다.'],
 code:`public class VarTest {
    public static void main(String[] args) {
        int age = 25;
        double height = 175.5;
        String name = "홍길동";
        boolean member = true;
        int total = age + 10;
        double avg = (double) total / 2;
        System.out.println(name + " " + total);
        System.out.println(avg);
    }
}`,
 notes:{0:'클래스 선언입니다. 파일 이름(VarTest.java)과 public 클래스 이름이 같아야 합니다.',1:'프로그램이 시작되는 main 메서드입니다. JVM이 가장 먼저 실행하는 곳입니다.',2:'int는 정수를 담는 기본 타입입니다. 값 25가 변수 age에 바로 저장됩니다.',3:'double은 소수를 담는 기본 타입입니다.',4:'String은 문자열입니다. 기본 타입이 아닌 참조 타입이라, 변수에는 문자열이 있는 위치(주소)가 저장됩니다.',5:'boolean은 true 또는 false만 담습니다.',6:'계산 결과를 새 변수에 저장합니다. 25 + 10 = 35',7:'(double)은 형변환입니다. 정수 35를 35.0으로 바꾼 뒤 나누므로 17.5가 됩니다. 형변환이 없으면 35 / 2 = 17 (정수끼리 나누면 소수점 아래를 버림).',8:'문자열 + 숫자는 덧셈이 아니라 이어 붙이기가 됩니다. → "홍길동 35"',9:'17.5를 출력합니다.'},
 trace:[{l:2,v:{age:'25'},n:'age 상자에 25를 넣습니다.'},{l:3,v:{age:'25',height:'175.5'},n:'height에 175.5를 넣습니다.'},{l:4,v:{age:'25',height:'175.5',name:'"홍길동" (주소 저장)'},n:'name에는 "홍길동"이 있는 위치가 저장됩니다.'},{l:5,v:{age:'25',height:'175.5',name:'"홍길동" (주소 저장)',member:'true'},n:'member에 true를 넣습니다.'},{l:6,v:{age:'25',height:'175.5',name:'"홍길동" (주소 저장)',member:'true',total:'35'},n:'age + 10 = 35를 total에 넣습니다.'},{l:7,v:{age:'25',height:'175.5',name:'"홍길동" (주소 저장)',member:'true',total:'35',avg:'17.5'},n:'(double) 35 → 35.0, 35.0 / 2 = 17.5'},{l:8,o:'홍길동 35',n:'name + " " + total → 문자열 "홍길동 35"를 출력합니다.'},{l:9,o:'17.5',n:'avg 값을 출력합니다. 프로그램 끝.'}],
 quiz:[{k:'blank',q:'정수 10을 저장하는 변수를 선언하세요.',code:'{{int}} count = 10;',lang:'java'},{k:'blank',q:'7을 2로 나눠 3.5가 나오도록 형변환하세요.',code:'double r = ({{double}}) 7 / 2;',lang:'java'},{k:'pick',q:'출력 결과는?',code:'System.out.println(7 / 2);',lang:'java',opts:['3','3.5','4','오류'],a:0,ex:'정수끼리 나누면 소수점 아래를 버린 정수가 나옵니다.'},{k:'pick',q:'출력 결과는?',code:'System.out.println("합계: " + 1 + 2);',lang:'java',opts:['합계: 3','합계: 12','오류'],a:1,ex:'왼쪽부터 계산합니다. "합계: " + 1이 먼저 문자열 "합계: 1"이 되고, 거기에 2가 이어 붙습니다. 3을 원하면 "합계: " + (1 + 2)처럼 괄호를 씁니다.'}],
 iq:'기본 타입과 참조 타입의 차이는?',
 iv:'기본 타입은 int, double, boolean처럼 값 자체를 저장하고, 참조 타입은 String, 배열, 객체처럼 값이 있는 위치(주소)를 저장합니다. 그래서 참조 타입을 다른 변수에 넣으면 같은 객체를 함께 가리키게 됩니다.'},
{id:'j2',t:'조건문과 반복문',
 concept:['조건문 if는 조건이 참일 때만 코드를 실행합니다. else로 거짓일 때를 처리합니다.','반복문 for는 횟수가 정해진 반복, while은 조건이 참인 동안 계속하는 반복에 씁니다.','break는 반복을 끝내고, continue는 이번 회차만 건너뜁니다.'],
 code:`public class LoopTest {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 4; i++) {
            if (i % 2 == 0) {
                sum += i;
            }
        }
        System.out.println("짝수 합: " + sum);
    }
}`,
 notes:{2:'sum은 짝수를 더해 갈 변수입니다. 0으로 시작해야 합니다.',3:'for (시작; 조건; 증감): i를 1부터 4까지 1씩 늘리며 반복합니다. 조건이 거짓이 되면 반복을 끝냅니다.',4:'%는 나머지 연산자입니다. i를 2로 나눈 나머지가 0이면 짝수입니다.',5:'sum += i는 sum = sum + i와 같습니다.',8:'반복이 끝난 뒤 결과를 출력합니다.'},
 trace:[{l:2,v:{sum:'0'},n:'sum을 0으로 시작합니다.'},{l:3,v:{sum:'0',i:'1'},n:'i = 1, 조건 1 <= 4 참 → 반복 시작'},{l:4,v:{sum:'0',i:'1'},n:'1 % 2 = 1 → 짝수가 아니므로 if 안을 건너뜁니다.'},{l:3,v:{sum:'0',i:'2'},n:'i++ → i = 2, 조건 참'},{l:4,v:{sum:'0',i:'2'},n:'2 % 2 = 0 → 짝수'},{l:5,v:{sum:'2',i:'2'},n:'sum = 0 + 2 = 2'},{l:3,v:{sum:'2',i:'3'},n:'i = 3, 조건 참'},{l:4,v:{sum:'2',i:'3'},n:'3 % 2 = 1 → 건너뜀'},{l:3,v:{sum:'2',i:'4'},n:'i = 4, 조건 4 <= 4 참'},{l:4,v:{sum:'2',i:'4'},n:'4 % 2 = 0 → 짝수'},{l:5,v:{sum:'6',i:'4'},n:'sum = 2 + 4 = 6'},{l:3,v:{sum:'6',i:'5'},n:'i = 5, 조건 5 <= 4 거짓 → 반복 종료'},{l:8,v:{sum:'6'},o:'짝수 합: 6',n:'결과를 출력합니다. i는 for 안에서만 쓰이는 변수라 반복이 끝나면 사라집니다.'}],
 quiz:[{k:'blank',q:'0부터 4까지 정확히 5번 반복하도록 비교 연산자를 쓰세요.',code:'for (int i = 0; i {{<}} 5; i++) {',lang:'java'},{k:'pick',q:'출력 결과는?',code:'for (int i = 1; i <= 5; i++) {\n    if (i == 3) break;\n    System.out.print(i);\n}',lang:'java',opts:['12','1245','12345'],a:0,ex:'break는 반복문 전체를 빠져나옵니다. i가 3이 되는 순간 끝나므로 1, 2만 출력됩니다.'},{k:'pick',q:'break를 continue로 바꾸면?',code:'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    System.out.print(i);\n}',lang:'java',opts:['12','1245','12345'],a:1,ex:'continue는 이번 회차의 남은 코드만 건너뛰고 다음 회차로 넘어갑니다.'}],
 iq:'break와 continue의 차이는?',
 iv:'break는 반복문을 완전히 빠져나오고, continue는 이번 회차의 남은 코드만 건너뛰고 다음 회차를 계속합니다. 예를 들어 목록에서 원하는 값을 찾으면 break로 멈추고, 빈 값만 건너뛸 때는 continue를 씁니다.'},
{id:'j3',t:'배열',
 concept:['배열은 같은 타입의 값 여러 개를 한 변수에 순서대로 담는 상자입니다.','칸 번호(인덱스)는 0부터 시작하고, 길이는 배열.length로 얻습니다.','배열은 참조 타입이라 다른 변수에 넣으면 주소만 복사됩니다.'],
 code:`public class ArrayTest {
    public static void main(String[] args) {
        int[] scores = {80, 95, 70};
        int max = scores[0];
        for (int i = 1; i < scores.length; i++) {
            if (scores[i] > max) {
                max = scores[i];
            }
        }
        System.out.println("최고점: " + max);
    }
}`,
 notes:{2:'배열을 만들면서 값 3개를 넣습니다. 칸 번호는 0부터라 scores[0] = 80, scores[1] = 95, scores[2] = 70입니다.',3:'첫 번째 값을 일단 최댓값으로 둡니다.',4:'scores.length는 배열 길이(3)입니다. 0번은 이미 max에 넣었으니 i는 1과 2만 돌면 됩니다.',5:'지금 칸의 값이 max보다 크면',6:'max를 그 값으로 바꿉니다.',9:'최고점: 95를 출력합니다.'},
 trace:[{l:2,v:{scores:'[80, 95, 70]'},n:'칸 3개짜리 배열을 만듭니다.'},{l:3,v:{scores:'[80, 95, 70]',max:'80'},n:'max = scores[0] = 80'},{l:4,v:{scores:'[80, 95, 70]',max:'80',i:'1'},n:'i = 1, 1 < 3 참'},{l:5,v:{scores:'[80, 95, 70]',max:'80',i:'1'},n:'scores[1] = 95 > 80 → 참'},{l:6,v:{scores:'[80, 95, 70]',max:'95',i:'1'},n:'max = 95'},{l:4,v:{scores:'[80, 95, 70]',max:'95',i:'2'},n:'i = 2, 2 < 3 참'},{l:5,v:{scores:'[80, 95, 70]',max:'95',i:'2'},n:'scores[2] = 70 > 95 → 거짓, 그대로'},{l:4,v:{scores:'[80, 95, 70]',max:'95',i:'3'},n:'i = 3, 3 < 3 거짓 → 반복 종료'},{l:9,v:{scores:'[80, 95, 70]',max:'95'},o:'최고점: 95',n:'결과를 출력합니다.'}],
 quiz:[{k:'pick',q:'실행하면 어떻게 될까요?',code:'int[] scores = {80, 95, 70};\nSystem.out.println(scores[3]);',lang:'java',opts:['70','0','ArrayIndexOutOfBoundsException 발생'],a:2,ex:'칸 번호는 0~2까지만 있습니다. 없는 칸을 읽으면 실행 중 예외가 납니다.'},{k:'blank',q:'배열 길이만큼 반복하세요.',code:'for (int i = 0; i < scores.{{length}}; i++) {',lang:'java'},{k:'pick',q:'출력 결과는?',code:'int[] a = {1, 2};\nint[] b = a;\nb[0] = 9;\nSystem.out.println(a[0]);',lang:'java',opts:['1','9','오류'],a:1,ex:'배열은 참조 타입이라 b = a는 주소만 복사합니다(얕은 복사). 같은 배열을 가리키므로 b를 바꾸면 a도 바뀝니다. 따로 복사하려면 a.clone()이나 Arrays.copyOf()를 씁니다.'}],
 iq:'얕은 복사와 깊은 복사의 차이는?',
 iv:'얕은 복사는 주소만 복사해 원본과 복사본이 같은 데이터를 가리키므로 한쪽을 바꾸면 다른 쪽도 바뀝니다. 깊은 복사는 데이터 자체를 새로 만들어 복사하므로 서로 영향을 주지 않습니다.'},
{id:'j4',t:'String 비교',
 concept:['String은 참조 타입이라 변수에는 문자열이 있는 위치(주소)가 저장됩니다.','==는 주소가 같은지, equals()는 내용이 같은지 비교합니다.','문자열 내용을 비교할 때는 항상 equals()를 씁니다.'],
 code:`public class StringTest {
    public static void main(String[] args) {
        String a = "java";
        String b = "java";
        String c = new String("java");
        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
    }
}`,
 notes:{2:'문자열 리터럴입니다. "java"는 문자열 상수 풀이라는 공간에 한 번만 만들어집니다.',3:'같은 리터럴이라 상수 풀의 같은 "java"를 가리킵니다. a와 b의 주소가 같습니다.',4:'new를 쓰면 상수 풀과 별개로 새 객체가 만들어집니다. 내용은 같아도 주소가 다릅니다.',5:'==는 주소 비교입니다. a와 b는 같은 곳을 가리키므로 true',6:'a와 c는 주소가 달라 false',7:'equals()는 내용 비교입니다. 둘 다 "java"이므로 true'},
 trace:[{l:2,v:{a:'@100 → "java"'},n:'상수 풀 100번지에 "java"를 만들고 a가 가리킵니다. (번지는 설명용 예시)'},{l:3,v:{a:'@100 → "java"',b:'@100 → "java"'},n:'이미 있는 "java"를 b도 같이 가리킵니다.'},{l:4,v:{a:'@100 → "java"',b:'@100 → "java"',c:'@200 → "java"'},n:'new로 200번지에 새 객체를 만듭니다.'},{l:5,o:'true',n:'a == b → 100 == 100 → true'},{l:6,o:'false',n:'a == c → 100 == 200 → false'},{l:7,o:'true',n:'a.equals(c) → 내용 "java" == "java" → true'}],
 quiz:[{k:'pick',q:'출력 결과는?',code:'String id = new String("admin");\nif (id == "admin") System.out.println("관리자");\nelse System.out.println("일반");',lang:'java',opts:['관리자','일반','오류'],a:1,ex:'new로 만든 문자열은 리터럴과 주소가 달라 ==는 false입니다. 로그인 아이디 비교에서 이 실수를 하면 맞는 아이디도 틀렸다고 나옵니다.'},{k:'blank',q:'입력값이 "admin"과 같은지 내용으로 비교하세요.',code:'if (input.{{equals}}("admin")) {',lang:'java'},{k:'pick',q:'input이 null일 수도 있을 때 더 안전한 코드는?',code:'String input = null;',lang:'java',opts:['input.equals("admin")','"admin".equals(input)'],a:1,ex:'input이 null이면 input.equals()는 NullPointerException이 납니다. 값이 확실한 리터럴 쪽에서 equals를 부르면 null이어도 false만 돌려줍니다.'}],
 iq:'String 비교에서 ==와 equals()의 차이는?',
 iv:'==는 두 변수가 같은 객체를 가리키는지 주소를 비교하고, equals()는 문자열 내용이 같은지 비교합니다. 리터럴끼리는 상수 풀을 공유해 ==도 true가 나올 수 있지만, new로 만들거나 입력받은 문자열은 주소가 다를 수 있어 내용 비교에는 항상 equals()를 써야 합니다.'}
];

/* 객체지향 */
const LO=[
{id:'o1',t:'클래스와 객체',file:'Main.java',
 concept:['클래스는 객체를 만드는 설계도이고, 객체는 new로 만든 실체입니다.','필드는 객체가 가진 값, 메서드는 객체가 할 수 있는 기능입니다.','객체 변수에는 객체가 있는 위치(주소)가 저장되고, 점(.)으로 필드와 메서드에 접근합니다.'],
 code:`class Patient {
    String name;
    int age;

    void info() {
        System.out.println(name + " / " + age + "세");
    }
}

public class Main {
    public static void main(String[] args) {
        Patient p1 = new Patient();
        p1.name = "김민수";
        p1.age = 68;
        p1.info();
    }
}`,
 notes:{0:'클래스는 객체를 만들기 위한 설계도입니다. 환자가 가질 정보(필드)와 기능(메서드)을 정의합니다.',1:'필드: 객체마다 따로 가지는 값입니다. 여기서는 환자 이름입니다.',2:'필드: 환자 나이입니다.',4:'메서드: 객체가 할 수 있는 기능입니다.',5:'자기 객체의 name과 age를 출력합니다.',11:'new Patient()로 설계도에서 실제 객체(인스턴스)를 하나 만들고, 그 주소를 변수 p1에 저장합니다.',12:'점(.)으로 객체의 필드에 접근해 값을 넣습니다.',13:'age 필드에 68을 넣습니다.',14:'p1 객체의 info() 메서드를 호출합니다.'},
 trace:[{l:11,v:{p1:'@100 → Patient{name=null, age=0}'},n:'new로 객체가 만들어집니다. 필드는 기본값(null, 0)으로 시작합니다. (번지는 설명용 예시)'},{l:12,v:{p1:'@100 → Patient{name="김민수", age=0}'},n:'p1이 가리키는 객체의 name에 "김민수"를 넣습니다.'},{l:13,v:{p1:'@100 → Patient{name="김민수", age=68}'},n:'age에 68을 넣습니다.'},{l:14,n:'info() 메서드를 호출하면 메서드 안으로 이동합니다.'},{l:5,o:'김민수 / 68세',n:'메서드 안의 name, age는 호출한 객체(p1)의 값입니다.'},{l:6,n:'메서드가 끝나면 호출한 곳으로 돌아갑니다. 프로그램 끝.'}],
 quiz:[{k:'pick',q:'클래스와 객체의 관계로 맞는 것은?',opts:['클래스는 설계도, 객체는 설계도로 만든 실체','클래스와 객체는 같은 말','객체가 클래스를 만든다'],a:0,ex:'붕어빵 틀(클래스)로 붕어빵(객체)을 여러 개 찍어 낼 수 있습니다.'},{k:'blank',q:'Patient 객체를 새로 만드세요.',code:'Patient p2 = {{new}} Patient();',lang:'java'},{k:'pick',q:'출력 결과는?',code:'Patient a = new Patient();\nPatient b = new Patient();\na.age = 30;\nSystem.out.println(b.age);',lang:'java',opts:['30','0','오류'],a:1,ex:'객체마다 필드를 따로 가집니다. b는 a와 다른 객체라 age는 기본값 0입니다.'}],
 iq:'클래스와 객체(인스턴스)의 차이는?',
 iv:'클래스는 객체를 만들기 위한 설계도로, 어떤 필드와 메서드를 가질지 정의합니다. 객체는 new로 그 설계도를 바탕으로 메모리에 실제로 만든 것이고, 같은 클래스로 만든 객체라도 각자 자기 필드 값을 따로 가집니다.'},
{id:'o2',t:'생성자와 this',file:'Main.java',
 concept:['생성자는 new로 객체를 만들 때 자동으로 한 번 실행되어 필드 값을 초기화합니다.','클래스 이름과 같고 반환 타입이 없습니다. 하나도 만들지 않으면 기본 생성자가 자동으로 생깁니다.','this는 지금 객체 자신을 뜻하며, 필드와 매개변수 이름이 같을 때 구분하는 데 씁니다.'],
 code:`class Patient {
    String name;
    int age;

    Patient(String name, int age) {
        this.name = name;
        this.age = age;
    }
}

public class Main {
    public static void main(String[] args) {
        Patient p = new Patient("이영희", 54);
        System.out.println(p.name + " " + p.age);
    }
}`,
 notes:{4:'생성자: 클래스 이름과 같고 반환 타입이 없습니다. new로 객체를 만들 때 한 번 실행되어 필드를 초기화합니다.',5:'this는 지금 만들어지는 객체 자신입니다. this.name은 필드, 오른쪽 name은 매개변수입니다.',6:'같은 방식으로 나이를 넣습니다.',12:'new Patient("이영희", 54)를 실행하면 생성자가 호출되어 값이 채워진 객체가 만들어집니다.',13:'출력: 이영희 54'},
 trace:[{l:12,n:'new Patient("이영희", 54) → 생성자를 호출합니다.'},{l:4,v:{name:'"이영희" (매개변수)',age:'54 (매개변수)'},n:'생성자로 들어오면서 매개변수 name, age가 값을 받습니다.'},{l:5,v:{name:'"이영희" (매개변수)',age:'54 (매개변수)','this.name':'"이영희"'},n:'필드 this.name에 매개변수 값을 저장합니다.'},{l:6,v:{name:'"이영희" (매개변수)',age:'54 (매개변수)','this.name':'"이영희"','this.age':'54'},n:'필드 this.age에 54를 저장합니다.'},{l:12,v:{p:'@100 → Patient{name="이영희", age=54}'},n:'생성자가 끝나면 초기화된 객체의 주소가 p에 저장됩니다. 매개변수는 생성자가 끝나면 사라집니다.'},{l:13,o:'이영희 54',n:'p의 필드 값을 출력합니다.'}],
 quiz:[{k:'pick',q:'생성자에 대한 설명으로 틀린 것은?',opts:['클래스 이름과 같다','반환 타입을 void로 적어야 한다','new로 객체를 만들 때 실행된다'],a:1,ex:'생성자는 반환 타입을 아예 적지 않습니다. void를 붙이면 생성자가 아니라 일반 메서드가 됩니다.'},{k:'blank',q:'필드 name에 매개변수 name을 넣으세요.',code:'{{this}}.name = name;',lang:'java'},{k:'pick',q:'생성자를 하나도 만들지 않으면?',opts:['컴파일러가 매개변수 없는 기본 생성자를 자동으로 만든다','객체를 만들 수 없다','컴파일 오류가 난다'],a:0,ex:'단, 매개변수가 있는 생성자를 하나라도 직접 만들면 기본 생성자는 자동으로 만들어지지 않습니다.'}],
 iq:'생성자란? this는 왜 쓰나요?',
 iv:'생성자는 new로 객체를 만들 때 한 번 실행되어 필드를 초기화하는 특별한 메서드로, 클래스 이름과 같고 반환 타입이 없습니다. this는 객체 자신을 가리키며, 매개변수 이름과 필드 이름이 같을 때 필드를 구분하려고 씁니다.'},
{id:'o3',t:'캡슐화',file:'Main.java',
 concept:['캡슐화는 데이터를 private으로 숨기고, public 메서드로만 접근하게 하는 것입니다.','setter에서 값을 검사해 잘못된 값이 저장되지 않게 막을 수 있습니다.','접근 제한자는 public(어디서나) > protected > default(같은 패키지) > private(자기 클래스만) 순으로 넓습니다.'],
 code:`class Prescription {
    private int qty;

    public void setQty(int qty) {
        if (qty <= 0) {
            System.out.println("수량 오류: " + qty);
            return;
        }
        this.qty = qty;
    }

    public int getQty() {
        return qty;
    }
}

public class Main {
    public static void main(String[] args) {
        Prescription rx = new Prescription();
        rx.setQty(30);
        rx.setQty(-5);
        System.out.println(rx.getQty());
    }
}`,
 notes:{1:'private: 이 클래스 안에서만 접근할 수 있습니다. 밖에서 rx.qty = -5처럼 직접 바꿀 수 없습니다.',3:'setter: 값을 넣는 통로입니다. public이라 밖에서 호출할 수 있습니다.',4:'잘못된 값(0 이하)을 걸러 냅니다. 이렇게 값을 검사할 수 있다는 것이 캡슐화의 핵심입니다.',6:'return으로 메서드를 바로 끝내 값이 저장되지 않게 합니다.',8:'검사를 통과한 값만 필드에 저장합니다.',11:'getter: 값을 꺼내는 통로입니다.',19:'정상 값 30 → 저장됩니다.',20:'-5 → 검사에서 걸러져 저장되지 않습니다.',21:'getQty()로 꺼낸 30을 출력합니다.'},
 trace:[{l:18,v:{'rx.qty':'0'},n:'객체를 만듭니다. qty는 0으로 시작합니다.'},{l:19,n:'setQty(30)을 호출합니다.'},{l:4,v:{'rx.qty':'0',qty:'30 (매개변수)'},n:'30 <= 0 → 거짓이라 통과합니다.'},{l:8,v:{'rx.qty':'30',qty:'30 (매개변수)'},n:'필드에 30을 저장합니다.'},{l:20,v:{'rx.qty':'30'},n:'setQty(-5)를 호출합니다.'},{l:4,v:{'rx.qty':'30',qty:'-5 (매개변수)'},n:'-5 <= 0 → 참, 잘못된 값입니다.'},{l:5,o:'수량 오류: -5',n:'오류 메시지를 출력합니다.'},{l:6,v:{'rx.qty':'30'},n:'return으로 메서드를 끝냅니다. 필드는 그대로 30입니다.'},{l:21,o:'30',n:'getQty()로 꺼낸 값 30을 출력합니다.'}],
 quiz:[{k:'pick',q:'Main 클래스에서 아래 코드를 실행하면?',code:'Prescription rx = new Prescription();\nrx.qty = 10;',lang:'java',opts:['정상 실행','컴파일 오류','10이 0으로 바뀜'],a:1,ex:'qty는 private이라 다른 클래스에서 직접 접근할 수 없습니다. setQty()를 거쳐야 합니다.'},{k:'blank',q:'다른 클래스에서 접근할 수 없게 접근 제한자를 쓰세요.',code:'{{private}} int qty;',lang:'java'},{k:'pick',q:'캡슐화를 하는 가장 큰 이유는?',opts:['잘못된 값이 들어오지 않게 데이터를 보호하려고','코드를 짧게 하려고','실행 속도를 높이려고'],a:0,ex:'값을 넣는 통로(setter)를 하나로 모으면 그곳에서 검사할 수 있습니다.'}],
 iq:'캡슐화란? getter와 setter를 쓰는 이유는?',
 iv:'캡슐화는 데이터를 private으로 숨기고, 정해진 메서드로만 접근하게 하는 것입니다. setter 안에서 값을 검사할 수 있어 잘못된 값이 들어오는 것을 막을 수 있고, 내부 구현을 바꿔도 밖에서 쓰는 코드는 그대로 둘 수 있습니다.'},
{id:'o4',t:'상속과 오버라이딩',file:'Main.java',
 concept:['상속(extends)은 부모 클래스의 필드와 메서드를 자식이 물려받아 재사용하는 것입니다.','자식 객체를 만들면 부모 생성자가 먼저 실행됩니다. super()로 부모 생성자를 호출합니다.','오버라이딩은 물려받은 메서드를 자식에 맞게 다시 정의하는 것입니다. @Override를 붙여 실수를 막습니다.'],
 code:`class Staff {
    String name;
    Staff(String name) { this.name = name; }
    void work() {
        System.out.println(name + ": 업무 처리");
    }
}

class Nurse extends Staff {
    Nurse(String name) { super(name); }
    @Override
    void work() {
        System.out.println(name + ": 투약 확인");
    }
}

public class Main {
    public static void main(String[] args) {
        Staff s = new Staff("박팀장");
        Nurse n = new Nurse("최간호");
        s.work();
        n.work();
    }
}`,
 notes:{0:'부모 클래스: 병원 직원의 공통 필드와 기능을 담습니다.',2:'생성자를 한 줄로 썼습니다. 이름을 받아 필드에 넣습니다.',8:'extends: Staff를 상속합니다. Nurse는 name 필드와 work()를 물려받습니다.',9:'super(name): 부모 생성자를 호출해 물려받은 name을 초기화합니다. 자식 생성자의 첫 줄에 와야 합니다.',10:'@Override: 부모 메서드를 다시 정의한다는 표시입니다. 이름이나 매개변수가 다르면 컴파일러가 오류로 알려 줍니다.',11:'오버라이딩: 부모의 work()를 간호사 업무에 맞게 다시 정의합니다.',20:'Staff의 work()가 실행됩니다.',21:'Nurse가 다시 정의한 work()가 실행됩니다.'},
 trace:[{l:18,v:{s:'Staff{name="박팀장"}'},n:'부모 클래스 객체를 만듭니다.'},{l:19,n:'Nurse 생성자를 호출합니다.'},{l:9,n:'super(name)으로 부모 생성자가 먼저 실행되어 name이 채워집니다.'},{l:19,v:{s:'Staff{name="박팀장"}',n:'Nurse{name="최간호"}'},n:'자식 객체가 완성됩니다. name은 부모에게서 물려받은 필드입니다.'},{l:20,n:'s.work() → Staff의 work()'},{l:4,o:'박팀장: 업무 처리',n:'부모의 work()가 실행됩니다.'},{l:21,n:'n.work() → Nurse가 다시 정의한 work()'},{l:12,o:'최간호: 투약 확인',n:'부모의 work() 대신 자식의 work()가 실행됩니다.'}],
 quiz:[{k:'pick',q:'출력 결과는?',code:'Staff x = new Nurse("한간호");\nx.work();',lang:'java',opts:['한간호: 업무 처리','한간호: 투약 확인','오류'],a:1,ex:'변수 타입은 Staff지만 실제 객체는 Nurse입니다. 오버라이딩된 메서드는 실제 객체 기준으로 실행됩니다(다음 레슨의 다형성).'},{k:'blank',q:'Staff를 상속하세요.',code:'class Doctor {{extends}} Staff {',lang:'java'},{k:'pick',q:'오버라이딩에 대한 설명으로 맞는 것은?',opts:['부모 메서드를 자식이 같은 형태로 다시 정의하는 것','같은 클래스에 이름이 같은 메서드를 매개변수만 다르게 여러 개 만드는 것','부모의 private 필드에 접근하는 것'],a:0,ex:'같은 이름에 매개변수만 다르게 여러 개 만드는 것은 오버로딩입니다.'}],
 iq:'오버로딩과 오버라이딩의 차이는?',
 iv:'오버로딩은 같은 클래스 안에서 이름은 같고 매개변수가 다른 메서드를 여러 개 만드는 것이고, 오버라이딩은 부모 클래스의 메서드를 자식 클래스가 같은 이름과 형태로 다시 정의하는 것입니다. 오버로딩은 같은 기능을 여러 입력으로, 오버라이딩은 물려받은 기능을 내 방식으로 바꾸는 것입니다.'},
{id:'o5',t:'다형성',file:'Main.java',
 concept:['다형성은 같은 코드가 실제 객체에 따라 다르게 동작하는 것입니다.','부모 타입 변수에 자식 객체를 담을 수 있습니다. (Staff s = new Nurse();)','메서드는 변수 타입이 아니라 실제 객체 기준으로 실행됩니다.'],
 code:`class Staff {
    void work() { System.out.println("업무 처리"); }
}
class Nurse extends Staff {
    void work() { System.out.println("투약 확인"); }
}
class Doctor extends Staff {
    void work() { System.out.println("진료"); }
}

public class Main {
    public static void main(String[] args) {
        Staff[] team = { new Nurse(), new Doctor(), new Staff() };
        for (Staff s : team) {
            s.work();
        }
    }
}`,
 notes:{0:'부모 클래스 Staff의 기본 work()입니다.',3:'Nurse와 Doctor 모두 Staff를 상속하고 work()를 오버라이딩합니다.',12:'부모 타입(Staff) 배열에 자식 객체(Nurse, Doctor)를 함께 담을 수 있습니다. 이것이 다형성입니다.',13:'향상된 for문: 배열에서 하나씩 꺼내 s에 넣고 반복합니다.',14:'같은 s.work() 호출이지만, 실제 객체가 무엇이냐에 따라 다른 메서드가 실행됩니다.'},
 trace:[{l:12,v:{team:'[Nurse, Doctor, Staff]'},n:'Staff 타입 배열에 서로 다른 객체 3개를 담습니다.'},{l:13,v:{team:'[Nurse, Doctor, Staff]',s:'Nurse 객체'},n:'첫 번째: s의 타입은 Staff지만 실제 객체는 Nurse입니다.'},{l:14,n:'s.work() → 실제 객체인 Nurse의 work()'},{l:4,o:'투약 확인',n:'Nurse가 다시 정의한 work()가 실행됩니다.'},{l:13,v:{team:'[Nurse, Doctor, Staff]',s:'Doctor 객체'},n:'두 번째: 실제 객체는 Doctor'},{l:14,n:'같은 호출 s.work()'},{l:7,o:'진료',n:'Doctor의 work()가 실행됩니다.'},{l:13,v:{team:'[Nurse, Doctor, Staff]',s:'Staff 객체'},n:'세 번째: 실제 객체는 Staff'},{l:14,n:'같은 호출 s.work()'},{l:1,o:'업무 처리',n:'Staff 객체는 부모의 work()가 그대로 실행됩니다.'}],
 quiz:[{k:'pick',q:'다음 중 올바른 코드는?',opts:['Staff s = new Nurse();','Nurse n = new Staff();'],a:0,ex:'자식 객체는 부모 타입 변수에 담을 수 있지만(업캐스팅), 부모 객체를 자식 타입 변수에 바로 담을 수는 없습니다.'},{k:'pick',q:'출력 결과는?',code:'Staff s = new Doctor();\ns.work();',lang:'java',opts:['업무 처리','진료','오류'],a:1,ex:'변수 타입이 아니라 실제 객체(Doctor)의 메서드가 실행됩니다.'},{k:'pick',q:'다형성의 장점으로 맞는 것은?',opts:['새 직종 클래스를 추가해도 s.work()를 호출하는 코드는 바꿀 필요가 없다','실행 속도가 빨라진다','private 필드에 접근할 수 있다'],a:0,ex:'부모 타입으로 다루기 때문에, 자식 클래스가 늘어나도 호출하는 쪽 코드는 그대로입니다.'}],
 iq:'다형성이란?',
 iv:'다형성은 같은 타입, 같은 메서드 호출이 실제 객체에 따라 다르게 동작하는 것입니다. 부모 타입 변수에 여러 자식 객체를 담고 같은 메서드를 호출하면 각 자식이 오버라이딩한 메서드가 실행됩니다. 덕분에 새 클래스를 추가해도 기존 코드를 고칠 필요가 줄어듭니다.'},
{id:'o6',t:'인터페이스',file:'Main.java',
 concept:['인터페이스는 "이 기능을 반드시 만들어라"라는 약속입니다. 메서드 형태만 적고, 몸체는 구현 클래스가 만듭니다.','클래스는 implements로 인터페이스를 구현하며, 여러 인터페이스를 동시에 구현할 수 있습니다.','변수 타입을 인터페이스로 두면 구현체를 바꿔도 호출하는 코드는 그대로입니다.'],
 code:`interface Alarm {
    void send(String msg);
}

class SmsAlarm implements Alarm {
    public void send(String msg) {
        System.out.println("[문자] " + msg);
    }
}
class AppAlarm implements Alarm {
    public void send(String msg) {
        System.out.println("[앱] " + msg);
    }
}

public class Main {
    public static void main(String[] args) {
        Alarm a = new SmsAlarm();
        a.send("검사 결과가 나왔습니다");
        a = new AppAlarm();
        a.send("검사 결과가 나왔습니다");
    }
}`,
 notes:{0:'인터페이스: "이 기능을 반드시 만들어라"라는 약속입니다. 몸체 없이 메서드 형태만 적습니다.',1:'인터페이스의 메서드는 자동으로 public abstract입니다.',4:'implements: Alarm 약속을 지키겠다는 뜻입니다. send()를 반드시 구현해야 합니다.',5:'인터페이스 메서드는 public이라 구현할 때도 public을 붙여야 합니다.',9:'같은 약속을 다른 방식으로 구현합니다.',17:'변수 타입을 인터페이스로 두면 구현체를 쉽게 바꿀 수 있습니다.',19:'알림 방식을 바꿔도 a.send() 호출 코드는 그대로입니다.'},
 trace:[{l:17,v:{a:'SmsAlarm 객체'},n:'인터페이스 타입 변수에 SmsAlarm 객체를 담습니다.'},{l:18,n:'a.send() → 실제 객체 SmsAlarm의 send()'},{l:6,o:'[문자] 검사 결과가 나왔습니다',n:'문자 방식으로 보냅니다.'},{l:19,v:{a:'AppAlarm 객체'},n:'같은 변수에 다른 구현체를 넣습니다.'},{l:20,n:'똑같은 a.send() 호출'},{l:11,o:'[앱] 검사 결과가 나왔습니다',n:'호출 코드는 같지만 다른 방식으로 동작합니다. Spring에서 Service를 인터페이스로 두는 이유와 같습니다.'}],
 quiz:[{k:'blank',q:'Alarm 인터페이스를 구현하세요.',code:'class EmailAlarm {{implements}} Alarm {',lang:'java'},{k:'pick',q:'추상 클래스와 인터페이스의 차이로 맞는 것은?',opts:['클래스는 인터페이스를 여러 개 구현할 수 있지만, 추상 클래스는 하나만 상속받을 수 있다','인터페이스는 하나만 구현할 수 있다','둘 다 new로 객체를 만들 수 있다'],a:0,ex:'추상 클래스와 인터페이스 모두 new로 직접 객체를 만들 수 없습니다.'},{k:'pick',q:'Alarm을 구현한 클래스가 send()를 만들지 않으면?',opts:['컴파일 오류','자동으로 빈 메서드가 생긴다','실행 중에만 오류가 난다'],a:0,ex:'인터페이스의 약속을 지키지 않으면 컴파일 단계에서 오류가 납니다.'}],
 iq:'추상 클래스와 인터페이스의 차이는?',
 iv:'추상 클래스는 일부 기능을 미리 구현해 둘 수 있고 하나만 상속받을 수 있습니다. 인터페이스는 반드시 구현해야 할 기능의 약속이고 여러 개를 동시에 구현할 수 있습니다. 공통 코드를 물려줄 때는 추상 클래스, 기능 규칙을 정하고 구현체를 바꿔 끼울 때는 인터페이스를 씁니다.'}
];

/* 컬렉션·예외 */
const LC=[
{id:'c1',t:'List·Set·Map',file:'Main.java',
 concept:['컬렉션은 여러 데이터를 담는 자료구조입니다. 배열과 달리 크기가 자동으로 늘어납니다.','List는 순서 있고 중복 허용, Set은 중복 불가, Map은 키-값 쌍입니다.','<String>처럼 제네릭으로 담을 타입을 정하면 잘못된 타입이 들어오는 것을 막습니다.'],
 code:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> drugs = new ArrayList<>();
        drugs.add("아스피린");
        drugs.add("메트포르민");
        drugs.add("아스피린");
        System.out.println(drugs.size());

        Map<String, Integer> stock = new HashMap<>();
        stock.put("D01", 120);
        stock.put("D01", 80);
        System.out.println(stock.get("D01"));
    }
}`,
 notes:{0:'java.util 패키지의 컬렉션 클래스를 가져옵니다.',4:'List: 순서가 있고 중복을 허용합니다. <String>은 제네릭으로, 문자열만 담겠다는 뜻입니다.',5:'add()로 맨 뒤에 추가합니다.',7:'같은 값도 다시 들어갑니다(중복 허용).',8:'size()는 담긴 개수입니다: 3',10:'Map: 키와 값의 쌍입니다. 키는 중복될 수 없습니다.',11:'put(키, 값)으로 저장합니다.',12:'같은 키로 다시 put하면 값이 덮어써집니다.',13:'get(키)로 값을 꺼냅니다: 80'},
 trace:[{l:4,v:{drugs:'[]'},n:'빈 리스트를 만듭니다.'},{l:5,v:{drugs:'[아스피린]'},n:'맨 뒤에 추가'},{l:6,v:{drugs:'[아스피린, 메트포르민]'},n:'순서대로 쌓입니다.'},{l:7,v:{drugs:'[아스피린, 메트포르민, 아스피린]'},n:'같은 값도 다시 들어갑니다(중복 허용).'},{l:8,o:'3',n:'담긴 개수 3을 출력합니다.'},{l:10,v:{drugs:'[아스피린, 메트포르민, 아스피린]',stock:'{}'},n:'빈 Map을 만듭니다.'},{l:11,v:{drugs:'[아스피린, 메트포르민, 아스피린]',stock:'{D01=120}'},n:'키 D01에 120을 저장합니다.'},{l:12,v:{drugs:'[아스피린, 메트포르민, 아스피린]',stock:'{D01=80}'},n:'같은 키라 새 항목이 생기지 않고 값만 80으로 바뀝니다.'},{l:13,o:'80',n:'키 D01의 값 80을 출력합니다.'}],
 quiz:[{k:'pick',q:'출력 결과는?',code:'Set<String> s = new HashSet<>();\ns.add("내과");\ns.add("내과");\nSystem.out.println(s.size());',lang:'java',opts:['1','2','오류'],a:0,ex:'Set은 중복을 허용하지 않아 같은 값은 한 번만 저장됩니다.'},{k:'blank',q:'문자열만 담는 리스트를 만드세요.',code:'List<{{String}}> names = new ArrayList<>();',lang:'java'},{k:'pick',q:'환자번호로 환자 이름을 빠르게 찾으려면 어떤 컬렉션이 알맞을까요?',opts:['Map','List','Set'],a:0,ex:'환자번호(키)와 이름(값)을 쌍으로 저장하는 Map이 알맞습니다.'}],
 iq:'List, Set, Map의 차이는?',
 iv:'List는 순서가 있고 중복을 허용하며, Set은 순서가 없고 중복을 허용하지 않습니다. Map은 키와 값을 쌍으로 저장하고 키는 중복될 수 없습니다. 예를 들어 처방 목록은 List, 진료과 종류는 Set, 환자번호로 환자를 찾을 때는 Map을 씁니다.'},
{id:'c2',t:'반복과 제네릭',file:'Main.java',
 concept:['향상된 for문 for (타입 변수 : 컬렉션)으로 컬렉션의 값을 하나씩 꺼낼 수 있습니다.','제네릭에는 기본 타입을 쓸 수 없어 int 대신 Integer 같은 Wrapper 클래스를 씁니다.','int와 Integer 사이의 변환은 자동으로 됩니다. 이를 오토박싱·언박싱이라고 합니다.'],
 code:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> qty = new ArrayList<>();
        qty.add(30);
        qty.add(14);
        qty.add(60);

        int total = 0;
        for (int q : qty) {
            total += q;
        }
        System.out.println("총 수량: " + total);
        System.out.println("첫 처방: " + qty.get(0));
    }
}`,
 notes:{4:'List<Integer>: 기본 타입 int는 컬렉션에 직접 넣을 수 없어 Wrapper 클래스 Integer를 씁니다.',5:'30을 넣으면 int가 Integer로 자동 변환됩니다(오토박싱).',9:'합계를 담을 변수입니다.',10:'향상된 for문: 리스트에서 하나씩 꺼내 q에 넣습니다. Integer가 다시 int로 바뀝니다(언박싱).',11:'꺼낸 값을 합계에 더합니다.',13:'총 수량: 104',14:'get(인덱스)로 0번째 값 30을 꺼냅니다.'},
 trace:[{l:4,v:{qty:'[]'},n:'빈 리스트를 만듭니다.'},{l:5,v:{qty:'[30]'},n:'30이 Integer로 바뀌어 들어갑니다.'},{l:6,v:{qty:'[30, 14]'},n:'14 추가'},{l:7,v:{qty:'[30, 14, 60]'},n:'60 추가'},{l:9,v:{qty:'[30, 14, 60]',total:'0'},n:'합계를 0으로 시작합니다.'},{l:10,v:{qty:'[30, 14, 60]',total:'0',q:'30'},n:'첫 번째 값 30을 꺼냅니다.'},{l:11,v:{qty:'[30, 14, 60]',total:'30',q:'30'},n:'total = 0 + 30'},{l:10,v:{qty:'[30, 14, 60]',total:'30',q:'14'},n:'두 번째 값 14'},{l:11,v:{qty:'[30, 14, 60]',total:'44',q:'14'},n:'total = 30 + 14'},{l:10,v:{qty:'[30, 14, 60]',total:'44',q:'60'},n:'세 번째 값 60'},{l:11,v:{qty:'[30, 14, 60]',total:'104',q:'60'},n:'total = 44 + 60. 더 꺼낼 값이 없어 반복이 끝납니다.'},{l:13,v:{qty:'[30, 14, 60]',total:'104'},o:'총 수량: 104',n:'합계를 출력합니다.'},{l:14,o:'첫 처방: 30',n:'인덱스 0의 값을 출력합니다.'}],
 quiz:[{k:'pick',q:'다음 코드는?',code:'List<int> list = new ArrayList<>();',lang:'java',opts:['정상 실행','컴파일 오류'],a:1,ex:'제네릭에는 기본 타입을 쓸 수 없습니다. List<Integer>로 써야 합니다.'},{k:'blank',q:'리스트의 값을 하나씩 꺼내는 향상된 for문을 완성하세요.',code:'for (int q {{:}} qty) {',lang:'java'},{k:'pick',q:'출력 결과는?',code:'List<String> d = new ArrayList<>();\nd.add("A");\nd.add("B");\nSystem.out.println(d.get(1));',lang:'java',opts:['A','B','오류'],a:1,ex:'인덱스는 0부터 시작하므로 get(1)은 두 번째 값입니다.'}],
 iq:'제네릭이란? 왜 쓰나요?',
 iv:'제네릭은 List<String>처럼 컬렉션에 담을 타입을 미리 정하는 문법입니다. 잘못된 타입이 들어오는 것을 컴파일 단계에서 막아 주고, 꺼낼 때 형변환을 하지 않아도 됩니다. 기본 타입은 쓸 수 없어 int 대신 Integer 같은 Wrapper 클래스를 씁니다.'},
{id:'c3',t:'예외 처리',file:'Main.java',
 concept:['예외는 실행 중에 생기는 오류입니다. 처리하지 않으면 프로그램이 그 자리에서 멈춥니다.','try에 위험한 코드를, catch에 예외가 났을 때 할 일을, finally에 항상 할 일을 씁니다.','예외가 나면 try의 나머지 코드는 건너뛰고 바로 catch로 이동합니다.'],
 code:`public class Main {
    public static void main(String[] args) {
        String input = "30정";
        int qty = 0;
        try {
            qty = Integer.parseInt(input);
            System.out.println("변환 성공");
        } catch (NumberFormatException e) {
            System.out.println("숫자가 아닙니다: " + input);
        } finally {
            System.out.println("검사 종료");
        }
        System.out.println("수량: " + qty);
    }
}`,
 notes:{2:'사용자가 수량 칸에 숫자가 아닌 글자를 섞어 입력한 상황입니다.',4:'try: 예외가 날 수 있는 코드를 감쌉니다.',5:'Integer.parseInt()는 문자열을 정수로 바꿉니다. "30정"은 숫자가 아니라 NumberFormatException이 발생합니다.',6:'예외가 나면 이 줄은 실행되지 않고 바로 catch로 넘어갑니다.',7:'catch: 해당 예외가 발생했을 때 실행할 코드입니다. e에는 예외 정보가 담깁니다.',9:'finally: 예외가 나든 안 나든 항상 실행됩니다. 파일이나 DB 연결을 닫을 때 씁니다.',12:'예외를 처리했기 때문에 프로그램이 멈추지 않고 계속 실행됩니다.'},
 trace:[{l:2,v:{input:'"30정"'},n:'입력값을 받습니다.'},{l:3,v:{input:'"30정"',qty:'0'},n:'qty를 0으로 시작합니다.'},{l:4,n:'try 블록을 시작합니다.'},{l:5,n:'"30정"을 정수로 바꾸려다 NumberFormatException이 발생합니다.'},{l:7,n:'7번 줄은 건너뛰고, 예외 타입이 맞는 catch로 이동합니다.'},{l:8,o:'숫자가 아닙니다: 30정',n:'오류 메시지를 출력합니다.'},{l:10,o:'검사 종료',n:'finally는 항상 실행됩니다.'},{l:12,o:'수량: 0',n:'프로그램이 멈추지 않고 계속 실행됩니다. qty는 바뀌지 않아 0입니다.'}],
 quiz:[{k:'pick',q:'input이 "30"이면 출력 순서는?',opts:['변환 성공 → 검사 종료 → 수량: 30','숫자가 아닙니다 → 검사 종료 → 수량: 0','변환 성공 → 수량: 30'],a:0,ex:'예외가 없으면 catch는 건너뛰지만 finally는 항상 실행됩니다.'},{k:'blank',q:'예외가 나든 안 나든 항상 실행되는 블록을 쓰세요.',code:'} {{finally}} {',lang:'java'},{k:'pick',q:'체크 예외에 해당하는 것은?',opts:['IOException','NullPointerException','ArrayIndexOutOfBoundsException'],a:0,ex:'파일·DB·네트워크처럼 외부 문제로 생길 수 있는 IOException, SQLException은 처리를 강제하는 체크 예외입니다. 나머지 둘은 코드 실수로 생기는 언체크(런타임) 예외입니다.'}],
 iq:'예외 처리는 왜 하나요? 체크 예외와 언체크 예외의 차이는?',
 iv:'예외 처리는 오류가 나도 프로그램이 멈추지 않고 적절히 대응하게 하려고 합니다. 체크 예외는 파일, DB처럼 외부 문제로 생길 수 있어 컴파일러가 처리를 강제하는 예외이고, 언체크 예외는 NullPointerException처럼 실행 중 코드 실수로 생기는 예외로 처리를 강제하지 않습니다.'}
];

/* JDBC */
const LJ=[
{id:'jd1',t:'JDBC 연결 순서',file:'PatientDao.java',
 concept:['JDBC는 자바에서 DB에 SQL을 보내고 결과를 받는 표준 API입니다. 실제 통신은 DB마다 제공하는 드라이버(jar)가 맡습니다.','순서는 연결(Connection) → SQL 준비(Statement) → 실행(executeQuery·executeUpdate) → 결과 처리(ResultSet) → 자원 해제(close)입니다.','ResultSet은 커서 방식이라 next()로 한 행씩 이동하며 getInt, getString으로 컬럼 값을 꺼냅니다.'],
 code:`import java.sql.*;

public class PatientDao {
    static final String URL = "jdbc:mysql://localhost:3306/hospital";

    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(URL, "user", "pw");
        Statement stmt = conn.createStatement();
        ResultSet rs = stmt.executeQuery("SELECT id, name FROM patient");

        while (rs.next()) {
            int id = rs.getInt("id");
            String name = rs.getString("name");
            System.out.println(id + " " + name);
        }

        rs.close();
        stmt.close();
        conn.close();
    }
}`,
 notes:{0:'java.sql 패키지에 Connection, Statement, ResultSet 같은 JDBC 인터페이스가 들어 있습니다.',3:'DB 주소(URL)입니다. jdbc:DB종류://호스트:포트/DB이름 형식입니다.',5:'JDBC 메서드는 체크 예외인 SQLException을 던질 수 있어, 처리하거나 throws로 넘겨야 합니다.',6:'1단계 연결: DriverManager가 URL과 계정으로 DB 연결(Connection)을 만듭니다. 드라이버 jar가 클래스패스에 있어야 합니다.',7:'2단계 준비: 연결을 통해 SQL을 보낼 Statement를 만듭니다.',8:'3단계 실행: SELECT는 executeQuery로 실행하고, 결과 표를 ResultSet으로 받습니다.',10:'4단계 결과 처리: next()는 커서를 다음 행으로 옮기고, 행이 있으면 true, 없으면 false를 돌려줍니다.',11:'현재 행의 id 컬럼 값을 int로 꺼냅니다.',12:'현재 행의 name 컬럼 값을 String으로 꺼냅니다.',16:'5단계 해제: 연 순서의 반대(ResultSet → Statement → Connection)로 닫습니다.',18:'Connection을 닫지 않으면 DB 연결이 계속 남아 연결 수가 부족해질 수 있습니다.'},
 trace:TR([
  {l:6,v:{conn:'연결됨 (hospital)'},n:'DB에 연결합니다. 예시로 patient 테이블에 환자 2명이 있다고 가정합니다.'},
  {l:7,v:{stmt:'Statement'},n:'SQL을 보낼 Statement를 만듭니다.'},
  {l:8,v:{rs:'결과 2행, 커서는 첫 행 앞'},n:'SELECT를 실행하고 결과를 ResultSet으로 받습니다. 처음 커서는 첫 행 앞에 있습니다.'},
  {l:10,v:{rs:'커서 → 1행 (1, 김민수)'},n:'next()가 커서를 1행으로 옮기고 true를 돌려줘 반복 안으로 들어갑니다.'},
  {l:11,v:{id:'1'},n:'id 컬럼 값 1을 꺼냅니다.'},
  {l:12,v:{name:'"김민수"'},n:'name 컬럼 값을 꺼냅니다.'},
  {l:13,o:'1 김민수',n:'한 행을 출력합니다.'},
  {l:10,v:{rs:'커서 → 2행 (2, 이영희)'},n:'다시 next(). 2행이 있으므로 true입니다.'},
  {l:11,v:{id:'2'},n:'id 값 2를 꺼냅니다.'},
  {l:12,v:{name:'"이영희"'},n:'name 값을 꺼냅니다.'},
  {l:13,o:'2 이영희',n:'두 번째 행을 출력합니다.'},
  {l:10,v:{rs:'커서 → 마지막 행 뒤'},d:['id','name'],n:'더 이상 행이 없어 next()가 false를 돌려주고 반복이 끝납니다.'},
  {l:16,v:{rs:'닫힘'},n:'ResultSet을 닫습니다.'},
  {l:17,v:{stmt:'닫힘'},n:'Statement를 닫습니다.'},
  {l:18,v:{conn:'닫힘'},n:'마지막으로 Connection을 닫습니다. 프로그램 끝.'}]),
 quiz:[{k:'blank',q:'ResultSet의 커서를 다음 행으로 옮기세요.',code:'while (rs.{{next}}()) {',lang:'java'},
  {k:'pick',q:'INSERT, UPDATE, DELETE를 실행할 때 쓰는 메서드는?',opts:['executeQuery()','executeUpdate()','next()'],a:1,ex:'executeUpdate()는 바뀐 행 수(int)를 돌려줍니다. executeQuery()는 SELECT용으로 ResultSet을 돌려줍니다.'},
  {k:'pick',q:'자원을 닫는 올바른 순서는?',opts:['Connection → Statement → ResultSet','ResultSet → Statement → Connection','순서는 상관없다'],a:1,ex:'나중에 연 것부터 닫습니다. 실무에서는 try-with-resources로 자동으로 닫는 경우가 많습니다.'}],
 iq:'JDBC로 DB 데이터를 조회하는 과정을 설명해 주세요.',
 iv:'JDBC는 자바에서 DB에 접근하는 표준 API입니다. DriverManager로 Connection을 얻고, Statement나 PreparedStatement로 SQL을 실행한 뒤, SELECT 결과는 ResultSet의 next()로 한 행씩 꺼냅니다. 마지막에 ResultSet, Statement, Connection을 연 순서의 반대로 닫아 연결이 남지 않게 합니다.'},

{id:'jd2',t:'PreparedStatement와 SQL 인젝션',file:'LoginDao.java',
 concept:['SQL 인젝션은 입력값에 SQL 구문을 섞어 넣어 쿼리 조건을 바꾸는 공격입니다.','Statement로 입력값을 SQL 문자열에 이어 붙이면, 입력이 SQL 문장의 일부가 되어 위험합니다.','PreparedStatement는 ?로 자리를 비운 SQL을 먼저 준비하고 값은 setXxx로 따로 넣습니다. 입력은 항상 값으로만 처리됩니다.'],
 code:`import java.sql.*;

public class LoginDao {
    // 위험: 입력값을 SQL 문자열에 그대로 이어 붙임
    String badSql(String id) {
        return "SELECT name FROM member WHERE id = '" + id + "'";
    }

    // 안전: ? 자리에 값을 따로 넣음
    String findName(Connection conn, String id) throws SQLException {
        String sql = "SELECT name FROM member WHERE id = ?";
        PreparedStatement ps = conn.prepareStatement(sql);
        ps.setString(1, id);
        ResultSet rs = ps.executeQuery();
        String name = null;
        if (rs.next()) {
            name = rs.getString("name");
        }
        rs.close();
        ps.close();
        return name;
    }
}`,
 notes:{4:'입력받은 아이디로 SQL 문자열을 만드는 위험한 방식입니다.',5:"입력값이 SQL 문장의 일부가 됩니다. 입력에 작은따옴표(')를 넣으면 SQL 구조 자체를 바꿀 수 있습니다.",9:'PreparedStatement를 쓰는 안전한 방식입니다.',10:'값이 들어갈 자리를 ?(바인드 변수)로 비워 둡니다.',11:'SQL 구조를 먼저 DB에 보내 확정(미리 컴파일)합니다.',12:'첫 번째 ?에 id를 문자열 값으로 넣습니다. 따옴표 같은 특수문자도 그냥 글자로 처리됩니다. ? 순서는 1부터 셉니다.',13:'?에 값이 채워진 상태로 실행합니다.',15:'결과가 있으면 그 행의 이름을 꺼냅니다.',18:'사용한 자원을 닫습니다.'},
 trace:TR([
  {l:4,v:{id:"' OR '1'='1"},n:"공격자가 아이디 칸에 ' OR '1'='1 을 입력했다고 가정합니다."},
  {l:5,v:{SQL:"SELECT name FROM member WHERE id = '' OR '1'='1'"},n:"이어 붙이면 조건이 id = '' OR '1'='1' 이 됩니다. '1'='1'은 항상 참이라 모든 회원이 조회됩니다."},
  {l:9,d:['SQL'],v:{},n:'같은 입력을 PreparedStatement 방식에 넣어 봅니다.'},
  {l:10,v:{sql:'SELECT name FROM member WHERE id = ?'},n:'값 자리는 ?로 비워 둡니다.'},
  {l:11,v:{ps:'구조가 확정된 SQL'},n:'SQL 구조가 먼저 정해집니다. 이후 들어오는 값은 구조를 바꿀 수 없습니다.'},
  {l:12,v:{ps:"? = \"' OR '1'='1\" (문자열 값)"},n:'입력 전체가 하나의 문자열 값으로 들어갑니다.'},
  {l:13,v:{rs:'0행'},n:"아이디가 정확히 ' OR '1'='1 인 회원을 찾으므로 결과가 없습니다."},
  {l:14,v:{name:'null'},n:'name을 null로 시작합니다.'},
  {l:15,n:'next()가 false라 if 안으로 들어가지 않습니다.'},
  {l:20,n:'null을 돌려줍니다. 로그인 실패로 처리되어 공격이 막힙니다.'}]),
 quiz:[{k:'blank',q:'첫 번째 ?에 문자열 id를 넣으세요.',code:'ps.{{setString}}(1, id);',lang:'java'},
  {k:'pick',q:'SQL 인젝션을 막는 방법으로 가장 알맞은 것은?',opts:['입력값을 SQL 문자열에 이어 붙인다','PreparedStatement의 ?에 값을 바인딩한다','SELECT 대신 executeUpdate를 쓴다'],a:1,ex:'바인딩된 값은 SQL 구조가 아니라 값으로만 처리됩니다.'},
  {k:'pick',q:'ps.setInt(1, 5)에서 1의 의미는?',opts:['첫 번째 ? 자리','1번 컬럼','넣을 값 1'],a:0,ex:'PreparedStatement의 ? 순서는 0이 아니라 1부터 셉니다.'}],
 iq:'SQL 인젝션이 무엇이고 어떻게 막나요?',
 iv:"SQL 인젝션은 입력값에 SQL 구문을 섞어 넣어 원래 쿼리의 조건을 바꾸는 공격입니다. 예를 들어 로그인 아이디 칸에 ' OR '1'='1 을 넣으면 조건이 항상 참이 되어 인증을 우회할 수 있습니다. PreparedStatement로 ? 자리에 값을 바인딩하면 입력이 SQL 구조가 아닌 값으로만 처리되어 막을 수 있고, MyBatis에서는 #{}를 쓰는 것이 같은 역할을 합니다."},

{id:'jd3',t:'트랜잭션',file:'PrescriptionDao.java',
 concept:['트랜잭션은 여러 SQL을 하나로 묶어 전부 반영(commit)하거나 전부 취소(rollback)하는 작업 단위입니다.','JDBC는 기본이 자동 커밋이라 SQL 한 번마다 바로 확정됩니다. 여러 SQL을 묶으려면 setAutoCommit(false)로 끕니다.','성공하면 commit(), 예외가 나면 catch에서 rollback()을 호출합니다. 트랜잭션의 성질은 원자성·일관성·격리성·지속성(ACID)입니다.'],
 code:`import java.sql.*;

public class PrescriptionDao {
    void prescribe(Connection conn, int drugId, int qty) throws SQLException {
        conn.setAutoCommit(false);
        try {
            PreparedStatement p1 = conn.prepareStatement(
                "INSERT INTO prescription(drug_id, qty) VALUES (?, ?)");
            p1.setInt(1, drugId);
            p1.setInt(2, qty);
            p1.executeUpdate();

            PreparedStatement p2 = conn.prepareStatement(
                "UPDATE drug SET stock = stock - ? WHERE id = ? AND stock >= ?");
            p2.setInt(1, qty);
            p2.setInt(2, drugId);
            p2.setInt(3, qty);
            int n = p2.executeUpdate();
            if (n == 0) throw new SQLException("재고 부족");

            conn.commit();
            System.out.println("처방 완료");
        } catch (SQLException e) {
            conn.rollback();
            System.out.println("롤백: " + e.getMessage());
        } finally {
            conn.setAutoCommit(true);
        }
    }
}`,
 notes:{4:'자동 커밋을 끕니다. 이제 commit()을 부르기 전까지 변경이 확정되지 않습니다.',6:'첫 번째 작업: 처방 기록을 추가할 SQL을 준비합니다.',10:'INSERT 실행. 아직 확정되지 않은 상태입니다.',12:'두 번째 작업: 재고를 줄입니다. stock >= ? 조건 때문에 재고가 부족하면 아무 행도 바뀌지 않습니다.',17:'executeUpdate는 바뀐 행 수를 돌려줍니다.',18:'바뀐 행이 0이면 재고 부족으로 보고 예외를 던집니다.',20:'두 작업이 모두 성공했을 때만 한꺼번에 확정합니다.',23:'중간에 예외가 나면 앞에서 실행한 INSERT까지 모두 취소합니다.',26:'자동 커밋을 원래대로 돌립니다. 예제를 짧게 하려고 PreparedStatement의 close는 생략했습니다.'},
 trace:TR([
  {l:3,v:{drugId:'7',qty:'30','drug 7 재고':'20','처방 행':'0'},n:'약품 7번 재고가 20개인데 30개를 처방하는 경우를 따라가 봅니다.'},
  {l:4,v:{autoCommit:'false'},n:'자동 커밋을 끕니다.'},
  {l:10,v:{'처방 행':'1 (미확정)'},n:'처방 INSERT가 실행됐지만 아직 확정 전입니다.'},
  {l:17,v:{n:'0'},n:'재고가 20이라 stock >= 30 조건에 맞지 않아 0행이 바뀝니다.'},
  {l:18,n:'n이 0이라 예외를 던집니다. commit()까지 가지 않고 catch로 이동합니다.'},
  {l:23,v:{'처방 행':'0 (취소됨)'},n:'rollback()으로 앞에서 실행한 INSERT까지 함께 취소됩니다. 처방만 남는 일이 없습니다.'},
  {l:24,o:'롤백: 재고 부족',n:'롤백 사유를 출력합니다.'},
  {l:26,v:{autoCommit:'true'},n:'finally는 성공·실패와 상관없이 항상 실행됩니다.'}]),
 quiz:[{k:'blank',q:'자동 커밋을 끄세요.',code:'conn.{{setAutoCommit}}(false);',lang:'java'},
  {k:'pick',q:'트랜잭션 중간에 오류가 나면 호출해야 하는 것은?',opts:['commit()','rollback()','close()'],a:1,ex:'rollback()은 트랜잭션 안에서 실행한 변경을 모두 취소합니다.'},
  {k:'pick',q:'트랜잭션의 원자성(Atomicity)이 뜻하는 것은?',opts:['모두 성공하거나 모두 취소된다','동시에 여러 명이 쓸 수 없다','한 번 저장되면 지워지지 않는다'],a:0,ex:'ACID의 A입니다. 처방 등록과 재고 차감처럼 묶인 작업은 하나라도 실패하면 전부 취소됩니다.'}],
 iq:'트랜잭션이 무엇이고 왜 필요한가요?',
 iv:'트랜잭션은 여러 SQL을 하나의 작업 단위로 묶어, 모두 성공하면 commit하고 하나라도 실패하면 rollback하는 것입니다. 예를 들어 처방을 등록하고 약 재고를 줄이는 작업에서 재고 차감이 실패했는데 처방만 남으면 데이터가 맞지 않게 됩니다. JDBC에서는 setAutoCommit(false)로 직접 관리하고, Spring에서는 @Transactional로 같은 일을 선언만으로 처리합니다.'}
];

/* MyBatis */
const LM=[
{id:'mb1',t:'Mapper 인터페이스와 XML',file:'PatientMapper.java / .xml',xmlFrom:7,
 concept:['MyBatis는 SQL을 XML에 적고 자바 메서드와 연결해 주는 SQL 매퍼 프레임워크입니다. JDBC의 연결·실행·결과 담기·close 같은 반복 코드를 대신 처리합니다.','Mapper 인터페이스의 전체 이름은 XML의 namespace와, 메서드 이름은 SQL 태그의 id와 같아야 서로 연결됩니다.','resultType에 적은 클래스의 필드에 같은 이름의 컬럼 값이 자동으로 담깁니다. 이름이 다르면 AS 별칭이나 resultMap으로 맞춥니다.'],
 code:`// PatientMapper.java
@Mapper
public interface PatientMapper {
    Patient findById(int id);
    List<Patient> findAll();
}

<!-- PatientMapper.xml -->
<mapper namespace="com.hospital.mapper.PatientMapper">
    <select id="findById" parameterType="int" resultType="Patient">
        SELECT id, name, age FROM patient WHERE id = #{id}
    </select>

    <select id="findAll" resultType="Patient">
        SELECT id, name, age FROM patient ORDER BY id
    </select>
</mapper>`,
 notes:{1:'@Mapper: MyBatis가 이 인터페이스의 구현 객체를 자동으로 만들어 Bean으로 등록합니다. 구현 클래스를 직접 작성하지 않습니다.',2:'인터페이스에는 메서드 선언만 있습니다.',3:'id로 환자 한 명을 조회합니다. 메서드 이름 findById가 XML의 id와 연결됩니다.',4:'결과가 여러 행이면 List로 받습니다.',8:'namespace에 인터페이스의 전체 이름(패키지 포함)을 적어 인터페이스와 XML을 연결합니다.',9:'id="findById"는 메서드 이름과 같아야 합니다. resultType은 결과 한 행을 담을 클래스입니다. (Patient 별칭 설정이 있다고 가정)',10:'#{id}는 메서드 매개변수 id 값으로 채워집니다. 실행될 때는 ?로 바뀌어 PreparedStatement처럼 안전하게 바인딩됩니다.',13:'결과가 여러 행이어도 resultType에는 List가 아니라 한 행의 타입(Patient)을 적습니다.'},
 trace:TR([
  {l:3,v:{호출:'patientMapper.findById(3)',id:'3'},n:'Service가 findById(3)을 호출합니다. 실제로는 MyBatis가 만든 구현 객체가 실행됩니다.'},
  {l:8,n:'namespace가 PatientMapper 인터페이스 이름과 같은 XML을 찾습니다.'},
  {l:9,n:'그 안에서 id가 findById인 SELECT를 찾습니다.'},
  {l:10,v:{실행SQL:'SELECT id, name, age FROM patient WHERE id = ?','? 값':'3'},n:'#{id}가 ?로 바뀌고 3이 바인딩되어 실행됩니다.'},
  {l:9,v:{결과:'Patient{id=3, name="박지훈", age=45}'},n:'resultType이 Patient라서 컬럼 id, name, age 값이 같은 이름의 필드에 담깁니다. (예시 데이터)'},
  {l:3,v:{반환:'Patient 객체'},n:'Service로 Patient 객체가 돌아갑니다. JDBC에서 직접 쓰던 연결·실행·close 코드는 MyBatis가 처리했습니다.'}]),
 quiz:[{k:'blank',q:'인터페이스 메서드 Patient findById(int id)와 연결되도록 빈칸을 채우세요.',code:'<select id="{{findById}}" resultType="Patient">',lang:'xml'},
  {k:'pick',q:'Mapper XML과 인터페이스를 연결하는 속성은?',opts:['namespace','resultType','parameterType'],a:0,ex:'namespace에 인터페이스의 전체 이름을 적습니다.'},
  {k:'pick',q:'findAll()이 List<Patient>를 돌려줄 때 resultType에 적을 값은?',opts:['List','Patient','List<Patient>'],a:1,ex:'resultType은 한 행을 담을 타입입니다. 여러 행이면 MyBatis가 알아서 List로 모아 줍니다.'}],
 iq:'MyBatis를 쓰는 이유와 Mapper 인터페이스·XML이 연결되는 방식을 설명해 주세요.',
 iv:'MyBatis는 SQL을 XML에 따로 두고 자바 메서드와 연결해 주는 프레임워크로, JDBC의 연결, 실행, 결과 매핑, 자원 해제 같은 반복 코드를 줄여 줍니다. Mapper 인터페이스의 전체 이름을 XML의 namespace에 적고, 메서드 이름과 SQL 태그의 id를 맞추면 MyBatis가 구현 객체를 만들어 호출 시 해당 SQL을 실행하고, 결과를 resultType 객체에 담아 돌려줍니다.'},

{id:'mb2',t:'#{}와 ${}의 차이',file:'DrugMapper.xml',xmlFrom:0,
 concept:['#{}는 실행 시 ?로 바뀌고 값이 따로 바인딩됩니다. PreparedStatement와 같아서 SQL 인젝션에 안전합니다.','${}는 값을 SQL 문장에 글자 그대로 붙입니다. 입력값에 쓰면 SQL 인젝션 위험이 있습니다.','값에는 #{}를 쓰고, 정렬 컬럼·테이블 이름처럼 바인딩할 수 없는 부분에만 ${}를 씁니다. 이때는 허용한 값인지 먼저 검사합니다.'],
 code:`<mapper namespace="com.hospital.mapper.DrugMapper">

    <!-- 값 비교: #{} → ? 로 바뀌어 안전하게 바인딩 -->
    <select id="findByName" resultType="Drug">
        SELECT * FROM drug WHERE name = #{name}
    </select>

    <!-- 정렬 컬럼: \${} → 글자 그대로 SQL에 붙음 -->
    <select id="findAllSorted" resultType="Drug">
        SELECT * FROM drug ORDER BY \${column}
    </select>

    <!-- 위험: 값 자리에 \${} 를 쓴 경우 -->
    <select id="badFind" resultType="Drug">
        SELECT * FROM drug WHERE name = '\${name}'
    </select>
</mapper>`,
 notes:{3:'메서드 findByName(String name)과 연결됩니다.',4:'#{name}은 실행 시 ?로 바뀌고 값은 setString처럼 따로 바인딩됩니다. 문자열이어도 따옴표를 직접 쓰지 않습니다.',8:'메서드 findAllSorted(String column)과 연결됩니다.',9:'ORDER BY 뒤의 컬럼 이름은 ?로 바인딩할 수 없어서 ${}로 글자를 그대로 붙입니다. Java 쪽에서 허용한 컬럼 이름(예: name, stock)만 들어오게 확인해야 합니다.',14:'${name}은 입력을 그대로 붙이므로 SQL 인젝션에 노출됩니다. 값에는 항상 #{}를 씁니다.'},
 trace:TR([
  {l:3,v:{name:'"타이레놀"'},n:'findByName("타이레놀")을 호출합니다.'},
  {l:4,v:{실행SQL:'SELECT * FROM drug WHERE name = ?','? 값':'"타이레놀"'},n:'#{name}이 ?로 바뀌고 값은 따로 바인딩됩니다.'},
  {l:8,d:['name','실행SQL','? 값'],v:{column:'"stock"'},n:'findAllSorted("stock")을 호출합니다.'},
  {l:9,v:{실행SQL:'SELECT * FROM drug ORDER BY stock'},n:'${column}이 글자 stock으로 바뀌어 SQL에 그대로 붙습니다.'},
  {l:13,d:['column','실행SQL'],v:{name:"\"' OR '1'='1\""},n:"badFind에 ' OR '1'='1 이 들어온 경우입니다."},
  {l:14,v:{실행SQL:"SELECT * FROM drug WHERE name = '' OR '1'='1'"},n:'입력이 SQL 구조를 바꿔 모든 약품이 조회됩니다. #{}였다면 이 입력은 그냥 값이라 결과가 0행입니다.'}]),
 quiz:[{k:'blank',q:'값을 안전하게 바인딩하도록 빈칸에 들어갈 기호를 쓰세요.',code:'SELECT * FROM drug WHERE name = {{#}}{name}',lang:'xml'},
  {k:'pick',q:'#{}와 ${}의 차이로 맞는 것은?',opts:['#{}는 ?로 바인딩, ${}는 글자 그대로 치환','둘 다 똑같이 ?로 바인딩','#{}는 컬럼 이름에만 쓴다'],a:0,ex:'#{}는 PreparedStatement 바인딩, ${}는 문자열 치환입니다.'},
  {k:'pick',q:'${}를 써야 하는 경우는?',opts:['WHERE name = 값','ORDER BY 뒤의 정렬 컬럼 이름','INSERT의 VALUES 값'],a:1,ex:'테이블·컬럼 이름처럼 SQL 구조의 일부는 바인딩할 수 없어 ${}를 씁니다. 이때는 허용 목록으로 입력을 검사합니다.'}],
 iq:'MyBatis에서 #{}와 ${}의 차이는?',
 iv:'#{}는 PreparedStatement의 ?로 바뀌고 값이 따로 바인딩되어 SQL 인젝션에 안전하고, 문자열이면 따옴표도 알아서 처리됩니다. ${}는 값을 SQL 문자열에 그대로 붙이기 때문에 입력값에 쓰면 인젝션 위험이 있습니다. 그래서 값에는 항상 #{}를 쓰고, ${}는 정렬 컬럼처럼 바인딩할 수 없는 부분에만 허용된 값인지 검사한 뒤 씁니다.'},

{id:'mb3',t:'동적 SQL',file:'PatientMapper.xml',xmlFrom:0,
 concept:['동적 SQL은 입력값에 따라 SQL 일부를 넣거나 빼는 기능입니다. 검색 조건이 선택 사항일 때 많이 씁니다.','<if test="조건">은 조건이 참일 때만 안의 SQL을 붙이고, <where>는 WHERE를 붙이면서 맨 앞의 AND·OR를 지워 줍니다.','<foreach>는 목록을 돌며 IN (?, ?, ?) 같은 SQL을 만들어 줍니다.'],
 code:`<select id="search" parameterType="map" resultType="Patient">
    SELECT id, name, dept FROM patient
    <where>
        <if test="name != null and name != ''">
            AND name LIKE CONCAT('%', #{name}, '%')
        </if>
        <if test="dept != null">
            AND dept = #{dept}
        </if>
    </where>
    ORDER BY id
</select>

<select id="findByIds" resultType="Patient">
    SELECT id, name, dept FROM patient WHERE id IN
    <foreach collection="ids" item="id" open="(" separator="," close=")">
        #{id}
    </foreach>
</select>`,
 notes:{0:'parameterType="map": 이름(name)과 진료과(dept)를 Map으로 받습니다.',2:'<where>는 안의 조건이 하나라도 있으면 WHERE를 붙이고, 맨 앞의 AND·OR는 지웁니다. 조건이 없으면 WHERE 자체를 붙이지 않습니다.',3:'test 조건이 참일 때만 안의 SQL이 붙습니다. 이름 검색어가 있을 때만 이름 조건을 넣습니다.',4:'LIKE와 CONCAT으로 이름에 검색어가 들어간 환자를 찾습니다. (MySQL 기준)',6:'진료과가 들어왔을 때만 진료과 조건을 붙입니다.',15:'<foreach>는 컬렉션을 돌며 SQL을 반복해 만듭니다. open·close로 괄호를, separator로 쉼표를 넣습니다.',16:'목록의 값 하나하나가 #{id}로 바인딩됩니다.'},
 trace:TR([
  {l:0,v:{name:'"김"',dept:'null'},n:'이름 검색어 "김"만 넣고 진료과는 비운 경우입니다.'},
  {l:3,n:'name이 null도 빈 문자열도 아니라 참입니다. 이름 조건이 붙습니다.'},
  {l:6,n:'dept가 null이라 거짓입니다. 진료과 조건은 빠집니다.'},
  {l:2,v:{실행SQL:"SELECT id, name, dept FROM patient WHERE name LIKE CONCAT('%', ?, '%') ORDER BY id"},n:'<where>가 WHERE를 붙이고 맨 앞의 AND를 지웁니다.'},
  {l:13,d:['name','dept','실행SQL'],v:{ids:'[1, 3, 5]'},n:'두 번째 예: findByIds에 [1, 3, 5]를 넘깁니다.'},
  {l:15,v:{실행SQL:'SELECT id, name, dept FROM patient WHERE id IN (?, ?, ?)'},n:'목록 길이만큼 #{id}를 반복하고 괄호와 쉼표를 붙입니다. ? 세 개에 1, 3, 5가 차례로 바인딩됩니다.'}]),
 quiz:[{k:'blank',q:'dept 값이 있을 때만 조건을 붙이는 태그를 쓰세요.',code:'<{{if}} test="dept != null">',lang:'xml'},
  {k:'pick',q:'<where> 태그가 하는 일로 맞는 것은?',opts:['조건이 있으면 WHERE를 붙이고 맨 앞의 AND를 지운다','항상 WHERE 1=1을 붙인다','조건을 모두 OR로 바꾼다'],a:0,ex:'조건이 하나도 없으면 WHERE도 붙이지 않습니다.'},
  {k:'pick',q:'ids가 [2, 4]일 때 foreach가 만드는 부분은?',opts:['IN (?, ?)','IN (2 4)','IN ?'],a:0,ex:'separator가 쉼표, open·close가 괄호이고 값은 ?로 바인딩됩니다.'}],
 iq:'동적 SQL은 언제 쓰나요?',
 iv:'동적 SQL은 입력 조건에 따라 SQL이 달라져야 할 때 씁니다. 예를 들어 환자 검색에서 이름과 진료과가 선택 조건이면 MyBatis의 <if>로 값이 있을 때만 조건을 붙이고, <where>로 WHERE와 맨 앞의 AND를 정리합니다. 여러 id를 한 번에 조회할 때는 <foreach>로 IN 절을 만듭니다. 이렇게 하면 조건 조합마다 SQL을 따로 만들지 않아도 됩니다.'}
];

/* Spring 핵심 */
const LS=[
{id:'sp1',t:'Bean과 의존성 주입(DI)',file:'Java 파일 2개',
 concept:['Bean은 스프링 컨테이너가 만들고 관리하는 객체입니다. @Component, @Service, @Repository, @Controller가 붙은 클래스가 컴포넌트 스캔으로 등록됩니다.','DI(의존성 주입)는 필요한 객체를 직접 new 하지 않고 스프링이 넣어 주는 방식입니다. 객체 생성의 주도권이 컨테이너로 넘어간 것을 IoC(제어의 역전)라고 합니다.','주입 방법은 생성자·세터·필드 주입이 있고, final로 만들 수 있고 테스트하기 쉬운 생성자 주입이 권장됩니다.'],
 code:`// PatientDao.java
@Repository
public class PatientDao {
    public String findName(int id) {
        return "김민수";   // DB 조회라고 가정
    }
}

// PatientService.java
@Service
public class PatientService {
    private final PatientDao dao;

    public PatientService(PatientDao dao) {   // 생성자 주입
        this.dao = dao;
    }

    public String greet(int id) {
        return dao.findName(id) + " 님";
    }
}`,
 notes:{1:'@Repository: DB 접근 계층 Bean이라는 표시입니다. 컴포넌트 스캔이 찾아 객체를 만듭니다.',4:'설명을 위해 DB 조회 대신 고정값을 돌려줍니다.',9:'@Service: 비즈니스 로직 계층 Bean입니다. @Controller, @Repository와 함께 @Component의 한 종류입니다.',11:'필요한 객체를 직접 new 하지 않고 필드로만 선언합니다. final이라 한 번 정해지면 바뀌지 않습니다.',13:'생성자 주입: 스프링이 이 생성자를 보고 PatientDao Bean을 찾아 넣어 줍니다. 생성자가 하나면 @Autowired를 생략해도 됩니다.',14:'받은 Bean을 필드에 저장합니다.',18:'주입받은 dao를 그대로 사용합니다. 어떤 객체가 들어올지는 스프링이 정합니다.'},
 trace:TR([
  {l:1,v:{컨테이너:'patientDao'},n:'애플리케이션이 시작되면 스프링이 @Repository가 붙은 클래스를 찾아 객체(Bean) patientDao를 만들어 보관합니다.'},
  {l:9,n:'@Service가 붙은 PatientService도 Bean으로 만들려고 합니다.'},
  {l:13,n:'생성자에 PatientDao가 필요하므로 컨테이너에 있는 patientDao Bean을 꺼내 넘깁니다.'},
  {l:14,v:{컨테이너:'patientDao, patientService',dao:'patientDao Bean'},n:'주입이 끝났습니다. PatientService는 PatientDao를 직접 만들지 않고도 쓸 수 있습니다.'},
  {l:17,v:{id:'1'},n:'요청이 들어와 greet(1)이 호출됩니다.'},
  {l:3,n:'dao.findName(1)로 PatientDao의 메서드로 이동합니다.'},
  {l:4,n:'"김민수"를 돌려줍니다.'},
  {l:18,v:{반환값:'"김민수 님"'},n:'두 문자열을 이어 "김민수 님"을 돌려줍니다.'}]),
 quiz:[{k:'pick',q:'DI(의존성 주입)에 대한 설명으로 맞는 것은?',opts:['필요한 객체를 스프링이 만들어 넣어 준다','필요한 객체를 직접 new로 만들어 쓴다','DB 연결을 자동으로 닫아 준다'],a:0,ex:'클래스는 필요한 것을 선언만 하고, 실제 객체는 컨테이너가 넣어 줍니다.'},
  {k:'blank',q:'서비스 계층 Bean으로 등록하는 어노테이션을 쓰세요.',code:'@{{Service}}',lang:'java'},
  {k:'pick',q:'생성자 주입을 권장하는 이유가 아닌 것은?',opts:['필드를 final로 만들 수 있다','필요한 의존성이 빠지면 객체를 만들 때 바로 알 수 있다','코드 줄 수가 가장 적다'],a:2,ex:'생성자 주입은 불변(final)으로 만들 수 있고, 의존성이 빠지면 바로 오류가 나며, 테스트에서 직접 넣기 쉽습니다. 줄 수가 가장 적은 것은 필드 주입입니다.'}],
 iq:'IoC와 DI를 설명해 주세요.',
 iv:'IoC(제어의 역전)는 객체를 만들고 연결하는 일을 개발자가 아니라 스프링 컨테이너가 맡는 것입니다. DI(의존성 주입)는 그 방법으로, 클래스가 필요한 객체를 직접 new 하지 않고 생성자 등으로 받아서 씁니다. 예를 들어 Service가 DAO를 생성자로 주입받으면 결합도가 낮아져 구현을 바꾸거나 테스트용 객체로 바꾸기 쉽습니다. 스프링에서는 final 필드와 생성자 주입 방식이 권장됩니다.'},

{id:'sp2',t:'@Controller와 @RestController',file:'Java 파일 2개',
 concept:['@Controller는 메서드가 돌려준 문자열을 뷰 이름으로 보고, JSP 같은 화면을 찾아 HTML을 응답합니다.','@RestController는 @Controller + @ResponseBody로, 돌려준 객체를 JSON 같은 데이터로 응답 본문에 바로 씁니다.','모든 요청은 DispatcherServlet이 먼저 받아 URL에 맞는 컨트롤러 메서드(@GetMapping 등)를 찾아 호출합니다.'],
 code:`// PatientController.java : 화면(HTML)을 돌려줌
@Controller
public class PatientController {
    @Autowired
    private PatientService service;

    @GetMapping("/patients")
    public String list(Model model) {
        model.addAttribute("list", service.findAll());
        return "patient/list";
    }
}

// PatientApiController.java : 데이터(JSON)를 돌려줌
@RestController
public class PatientApiController {
    @Autowired
    private PatientService service;

    @GetMapping("/api/patients")
    public List<Patient> list() {
        return service.findAll();
    }
}`,
 notes:{1:'@Controller: 메서드가 돌려준 문자열을 뷰(화면) 이름으로 해석합니다.',3:'필드 주입입니다. 예제를 짧게 하려고 썼고, 실무에서는 생성자 주입이 권장됩니다.',6:'GET /patients 요청을 이 메서드에 연결합니다.',7:'Model은 화면에 넘길 데이터를 담는 상자입니다.',8:'"list"라는 이름으로 환자 목록을 담습니다. JSP에서 ${list}로 꺼내 씁니다.',9:'뷰 이름입니다. ViewResolver가 설정된 접두사·접미사를 붙여 /WEB-INF/views/patient/list.jsp 같은 파일을 찾습니다.',14:'@RestController = @Controller + @ResponseBody. 돌려준 객체를 화면이 아니라 응답 본문(주로 JSON)으로 보냅니다.',19:'GET /api/patients 요청을 연결합니다.',21:'List<Patient>를 돌려주면 Jackson 같은 변환기가 JSON 배열로 바꿔 응답합니다.'},
 trace:TR([
  {l:6,v:{요청:'GET /patients'},n:'브라우저가 /patients를 요청하면 DispatcherServlet이 이 메서드를 찾아 호출합니다.'},
  {l:8,v:{model:'list = [김민수, 이영희]'},n:'환자 목록을 model에 담습니다. (예시 데이터)'},
  {l:9,v:{반환:'"patient/list" (뷰 이름)'},n:'이 문자열은 데이터가 아니라 화면 이름입니다.'},
  {l:9,v:{응답:'list.jsp가 만든 HTML 화면'},n:'ViewResolver가 JSP를 찾고, JSP가 model 데이터를 넣어 HTML을 만들어 응답합니다.'},
  {l:19,d:['model','반환','응답'],v:{요청:'GET /api/patients'},n:'이번에는 /api/patients를 요청합니다.'},
  {l:21,v:{반환:'List<Patient> (2명)'},n:'환자 목록 객체를 그대로 돌려줍니다.'},
  {l:21,v:{응답:'[{"id":1,"name":"김민수"},{"id":2,"name":"이영희"}]'},n:'@RestController라 화면을 찾지 않고, 객체를 JSON으로 바꿔 그대로 응답합니다.'}]),
 quiz:[{k:'pick',q:'JSON 데이터를 돌려주는 API 컨트롤러에 붙이는 어노테이션은?',opts:['@Controller','@RestController','@Service'],a:1,ex:'@RestController는 반환값을 응답 본문에 바로 씁니다.'},
  {k:'pick',q:'@Controller 메서드가 "patient/list"를 돌려주면?',opts:['patient/list라는 글자가 그대로 응답된다','patient/list 뷰(JSP 등)를 찾아 화면을 만든다','오류가 난다'],a:1,ex:'@Controller에서 문자열 반환값은 뷰 이름입니다. 글자를 그대로 보내려면 @ResponseBody가 필요합니다.'},
  {k:'blank',q:'@Controller와 @ResponseBody를 합친 어노테이션을 쓰세요.',code:'@{{RestController}}',lang:'java'}],
 iq:'@Controller와 @RestController의 차이는?',
 iv:'@Controller는 메서드가 돌려준 문자열을 뷰 이름으로 보고 JSP 같은 화면을 만들어 HTML로 응답합니다. @RestController는 @Controller에 @ResponseBody가 합쳐진 것으로, 돌려준 객체를 화면을 거치지 않고 JSON 같은 데이터로 응답 본문에 바로 씁니다. 그래서 서버에서 화면을 만드는 웹 페이지는 @Controller를, 프런트엔드나 앱이 데이터를 받아 가는 REST API는 @RestController를 씁니다.'},

{id:'sp3',t:'@Transactional',file:'PrescriptionService.java',
 concept:['@Transactional을 붙인 메서드는 하나의 트랜잭션으로 실행됩니다. 정상 종료면 commit, 런타임 예외가 나면 rollback 됩니다.','스프링이 만든 프록시가 메서드 호출 앞뒤에서 트랜잭션을 열고 닫습니다. JDBC에서 직접 쓰던 setAutoCommit·commit·rollback을 대신 해 주는 것입니다.','주의: 기본은 런타임 예외만 롤백하고, 예외를 catch로 삼키면 커밋되며, 같은 클래스 안에서 직접 호출하면 적용되지 않습니다.'],
 code:`@Service
public class PrescriptionService {
    @Autowired
    private PrescriptionMapper prescriptionMapper;
    @Autowired
    private DrugMapper drugMapper;

    @Transactional
    public void prescribe(int drugId, int qty) {
        prescriptionMapper.insert(drugId, qty);
        int n = drugMapper.decreaseStock(drugId, qty);
        if (n == 0) {
            throw new IllegalStateException("재고 부족");
        }
    }
}`,
 notes:{2:'예제를 짧게 하려고 필드 주입을 썼습니다.',7:'@Transactional: 메서드 시작 전에 트랜잭션을 열고, 정상 종료면 commit, 런타임 예외가 나면 rollback 합니다.',9:'처방 등록 INSERT. 아직 확정 전입니다.',10:'재고 차감 UPDATE. 재고가 부족하면 바뀐 행 수가 0입니다. (XML에 stock >= #{qty} 조건이 있다고 가정)',12:'IllegalStateException은 런타임 예외라 기본 설정으로 롤백됩니다. 체크 예외는 rollbackFor를 지정해야 롤백됩니다.'},
 trace:TR([
  {l:8,v:{drugId:'7',qty:'30','drug 7 재고':'20','처방 행':'0'},n:'Controller가 prescribe(7, 30)을 호출합니다. 실제로는 스프링이 만든 프록시가 먼저 받습니다.'},
  {l:7,v:{트랜잭션:'시작'},n:'프록시가 트랜잭션을 엽니다. JDBC의 setAutoCommit(false)에 해당합니다.'},
  {l:9,v:{'처방 행':'1 (미확정)'},n:'처방 INSERT가 실행됩니다.'},
  {l:10,v:{n:'0'},n:'재고 20이 30보다 적어 차감되지 않고 0행이 바뀝니다.'},
  {l:12,n:'런타임 예외를 던집니다.'},
  {l:7,v:{트랜잭션:'rollback','처방 행':'0 (취소됨)'},n:'예외가 메서드 밖으로 나가자 프록시가 rollback 합니다. 앞의 INSERT도 함께 취소됩니다. try-catch나 commit 코드를 직접 쓰지 않았습니다.'}]),
 quiz:[{k:'blank',q:'메서드 전체를 하나의 트랜잭션으로 묶는 어노테이션을 쓰세요.',code:'@{{Transactional}}',lang:'java'},
  {k:'pick',q:'@Transactional 메서드에서 기본 설정으로 롤백되는 경우는?',opts:['RuntimeException이 발생했을 때','메서드가 정상 종료됐을 때','체크 예외(IOException 등)가 발생했을 때'],a:0,ex:'기본은 런타임 예외와 Error만 롤백합니다. 체크 예외도 롤백하려면 rollbackFor = Exception.class처럼 지정합니다.'},
  {k:'pick',q:'메서드 안에서 예외를 catch로 잡고 다시 던지지 않으면?',opts:['롤백된다','롤백되지 않고 커밋된다','컴파일 오류가 난다'],a:1,ex:'프록시는 예외가 메서드 밖으로 나와야 롤백합니다. 잡아서 삼키면 정상 종료로 보고 커밋합니다.'}],
 iq:'@Transactional은 어떻게 동작하나요? 주의할 점은?',
 iv:'@Transactional을 붙이면 스프링이 그 클래스의 프록시 객체를 만들어, 메서드 호출 전에 트랜잭션을 시작하고 정상 종료면 커밋, 런타임 예외가 밖으로 나오면 롤백합니다. JDBC에서 setAutoCommit(false), commit, rollback을 직접 쓰던 일을 선언만으로 처리하는 것입니다. 주의할 점은 체크 예외는 기본적으로 롤백되지 않아 rollbackFor 지정이 필요하고, 예외를 catch로 삼키면 커밋되며, 같은 클래스 안에서 메서드를 직접 호출하면 프록시를 거치지 않아 적용되지 않는다는 것입니다.'}
];

/* REST API */
const LR=[
{id:'r1',t:'HTTP 메서드와 URL 설계',file:'PatientApiController.java',
 concept:['REST는 자원을 URL(명사)로, 행동을 HTTP 메서드(GET·POST·PUT·DELETE)로 표현하는 API 설계 방식입니다.','GET은 조회, POST는 생성, PUT은 전체 수정(PATCH는 일부 수정), DELETE는 삭제입니다.','@GetMapping, @PostMapping처럼 메서드별 어노테이션으로 요청을 연결하고, @RequestMapping으로 공통 URL을 묶습니다.'],
 code:`@RestController
@RequestMapping("/api/patients")
public class PatientApiController {
    @Autowired
    private PatientService service;

    @GetMapping                    // 목록 조회
    public List<Patient> list() { return service.findAll(); }

    @GetMapping("/{id}")           // 한 명 조회
    public Patient get(@PathVariable int id) { return service.find(id); }

    @PostMapping                   // 등록
    public void add(@RequestBody Patient p) { service.add(p); }

    @PutMapping("/{id}")           // 수정
    public void update(@PathVariable int id, @RequestBody Patient p) { service.update(id, p); }

    @DeleteMapping("/{id}")        // 삭제
    public void delete(@PathVariable int id) { service.delete(id); }
}`,
 notes:{1:'클래스 안 모든 메서드의 URL 앞에 /api/patients가 붙습니다.',6:'GET /api/patients → 환자 목록 조회. URL은 자원(patients)을, HTTP 메서드는 행동(조회)을 나타냅니다.',9:'GET /api/patients/3 → 3번 환자 조회. {id} 자리 값이 @PathVariable로 들어옵니다.',12:'POST /api/patients → 새 환자 등록. 데이터는 요청 본문(JSON)으로 옵니다.',15:'PUT /api/patients/3 → 3번 환자 정보 수정.',18:'DELETE /api/patients/3 → 3번 환자 삭제.'},
 trace:TR([
  {l:6,v:{요청:'GET /api/patients',실행:'list()'},n:'목록 조회 요청은 list()가 처리합니다.'},
  {l:9,v:{요청:'GET /api/patients/3',실행:'get(3)'},n:'같은 GET이라도 URL 뒤에 번호가 있으면 get()이 처리합니다.'},
  {l:12,v:{요청:'POST /api/patients  본문 {"name":"최수아","age":29}',실행:'add(p)'},n:'URL은 목록 조회와 같지만 HTTP 메서드가 POST라 add()가 실행됩니다.'},
  {l:15,v:{요청:'PUT /api/patients/3  본문 {"name":"박지훈","age":46}',실행:'update(3, p)'},n:'3번 환자 정보를 본문 내용으로 수정합니다.'},
  {l:18,v:{요청:'DELETE /api/patients/3',실행:'delete(3)'},n:'URL에 delete, get 같은 동사를 넣지 않고 HTTP 메서드로 행동을 구분합니다.'}]),
 quiz:[{k:'pick',q:'3번 환자를 삭제하는 REST 요청으로 알맞은 것은?',opts:['GET /api/deletePatient?id=3','DELETE /api/patients/3','POST /api/patients/delete/3'],a:1,ex:'자원은 URL(명사)로, 행동은 HTTP 메서드로 표현합니다.'},
  {k:'blank',q:'새 환자를 등록하는 메서드에 붙일 어노테이션을 쓰세요.',code:'@{{PostMapping}}',lang:'java'},
  {k:'pick',q:'PUT과 PATCH의 차이로 맞는 것은?',opts:['PUT은 전체 수정, PATCH는 일부 수정','PUT은 조회, PATCH는 삭제','차이가 없다'],a:0,ex:'PUT은 자원 전체를 바꾸고, PATCH는 일부 필드만 바꿀 때 씁니다.'}],
 iq:'REST API란 무엇이고, 설계할 때 어떤 원칙을 지키나요?',
 iv:'REST API는 자원을 URL로 표현하고, 그 자원에 대한 행동을 GET, POST, PUT, DELETE 같은 HTTP 메서드로 나타내는 방식의 API입니다. 예를 들어 환자 목록은 GET /api/patients, 3번 환자 삭제는 DELETE /api/patients/3처럼 URL에는 명사를 쓰고 동사는 넣지 않습니다. 결과는 상태 코드로 알리고, 데이터는 주로 JSON으로 주고받습니다.'},

{id:'r2',t:'@PathVariable·@RequestParam·@RequestBody',file:'PatientApiController.java',
 concept:['@PathVariable은 /patients/3처럼 URL 경로 안의 값을 받습니다. 자원 하나를 지정할 때 씁니다.','@RequestParam은 ?dept=내과&page=2 같은 쿼리 스트링 값을 받습니다. 검색 조건과 페이지 번호에 씁니다.','@RequestBody는 요청 본문의 JSON을 자바 객체로 바꿔 받습니다. 등록·수정(POST·PUT)에 씁니다.'],
 code:`@RestController
@RequestMapping("/api/patients")
public class PatientApiController {
    @Autowired
    private PatientService service;

    // GET /api/patients/3
    @GetMapping("/{id}")
    public Patient get(@PathVariable int id) {
        return service.find(id);
    }

    // GET /api/patients?dept=내과
    @GetMapping
    public List<Patient> search(@RequestParam String dept,
                                @RequestParam(defaultValue = "1") int page) {
        return service.search(dept, page);
    }

    // POST /api/patients   본문: {"name":"최수아","age":29}
    @PostMapping
    public Patient add(@RequestBody Patient p) {
        return service.add(p);
    }
}`,
 notes:{7:'URL 경로의 {id} 자리를 비워 둡니다.',8:'@PathVariable: /api/patients/3에서 3을 int id로 받습니다. 특정 자원 하나를 가리킬 때 씁니다.',14:'@RequestParam: ?dept=내과처럼 쿼리 스트링 값을 받습니다. 기본은 필수라 값이 없으면 400 오류가 납니다.',15:'defaultValue를 주면 값이 없을 때 1을 쓰고, 필수 조건도 풀립니다.',20:'POST 요청을 연결합니다.',21:'@RequestBody: 요청 본문의 JSON을 Patient 객체로 바꿔 받습니다. JSON 키와 필드 이름이 같아야 합니다.'},
 trace:TR([
  {l:7,v:{요청:'GET /api/patients/3'},n:'경로에 번호가 있는 요청입니다.'},
  {l:8,v:{id:'3'},n:'경로의 "3"이 int로 바뀌어 id에 들어갑니다.'},
  {l:14,d:['id'],v:{요청:'GET /api/patients?dept=내과'},n:'쿼리 스트링이 있는 요청입니다.'},
  {l:14,v:{dept:'"내과"'},n:'dept 파라미터 값이 들어갑니다.'},
  {l:15,v:{page:'1 (기본값)'},n:'page가 요청에 없어서 defaultValue 1이 들어갑니다.'},
  {l:20,d:['dept','page'],v:{요청:'POST /api/patients'},n:'본문에 JSON이 담긴 요청입니다.'},
  {l:21,v:{p:'Patient{name="최수아", age=29}'},n:'JSON 본문이 Patient 객체로 바뀌어 들어옵니다.'}]),
 quiz:[{k:'pick',q:'/api/patients/7에서 7을 받는 어노테이션은?',opts:['@PathVariable','@RequestParam','@RequestBody'],a:0,ex:'URL 경로 안의 값은 @PathVariable로 받습니다.'},
  {k:'pick',q:'/api/patients?dept=외과에서 외과를 받는 어노테이션은?',opts:['@PathVariable','@RequestParam','@RequestBody'],a:1,ex:'? 뒤의 쿼리 스트링 값은 @RequestParam으로 받습니다.'},
  {k:'blank',q:'JSON 본문을 객체로 받도록 빈칸을 채우세요.',code:'public Patient add(@{{RequestBody}} Patient p)',lang:'java'}],
 iq:'@PathVariable, @RequestParam, @RequestBody의 차이는?',
 iv:'@PathVariable은 /patients/3처럼 URL 경로에 들어 있는 값을 받아 특정 자원을 지정할 때 씁니다. @RequestParam은 ?dept=내과처럼 쿼리 스트링 값을 받아 검색, 필터, 페이지 번호에 씁니다. @RequestBody는 POST나 PUT 요청 본문의 JSON을 자바 객체로 바꿔 받을 때 씁니다.'},

{id:'r3',t:'상태 코드와 ResponseEntity',file:'PatientApiController.java',
 concept:['상태 코드는 요청 결과를 숫자로 알려 줍니다. 2xx 성공, 3xx 이동, 4xx 클라이언트 오류, 5xx 서버 오류입니다.','자주 쓰는 코드: 200 OK, 201 Created, 400 Bad Request, 401 인증 필요, 403 권한 없음, 404 Not Found, 500 서버 내부 오류.','ResponseEntity로 상태 코드, 헤더, 본문을 함께 정해 돌려줄 수 있습니다.'],
 code:`@RestController
@RequestMapping("/api/patients")
public class PatientApiController {
    @Autowired
    private PatientService service;

    @GetMapping("/{id}")
    public ResponseEntity<Patient> get(@PathVariable int id) {
        Patient p = service.find(id);
        if (p == null) {
            return ResponseEntity.notFound().build();     // 404
        }
        return ResponseEntity.ok(p);                      // 200
    }

    @PostMapping
    public ResponseEntity<Patient> add(@RequestBody Patient p) {
        Patient saved = service.add(p);
        URI location = URI.create("/api/patients/" + saved.getId());
        return ResponseEntity.created(location).body(saved);   // 201
    }
}`,
 notes:{7:'ResponseEntity는 상태 코드, 헤더, 본문을 함께 담는 응답 객체입니다.',9:'찾는 환자가 없을 때입니다.',10:'404 Not Found: 요청한 자원이 없습니다. 본문 없이 응답합니다.',12:'200 OK: 성공. 본문에 환자 JSON을 담습니다.',18:'새로 만든 자원의 주소입니다.',19:'201 Created: 새 자원이 생성됐다는 뜻입니다. Location 헤더에 새 주소를 담아 보냅니다.'},
 trace:TR([
  {l:6,v:{요청:'GET /api/patients/3'},n:'있는 환자를 조회하는 경우입니다.'},
  {l:8,v:{p:'Patient{id=3, name="박지훈"}'},n:'3번 환자를 찾았습니다. (예시 데이터)'},
  {l:12,v:{응답:'200 OK + 환자 JSON'},n:'성공 응답을 보냅니다.'},
  {l:6,d:['p','응답'],v:{요청:'GET /api/patients/99'},n:'없는 환자를 조회하는 경우입니다.'},
  {l:8,v:{p:'null'},n:'99번 환자가 없어 null이 돌아옵니다.'},
  {l:10,v:{응답:'404 Not Found'},n:'자원이 없다는 404를 보냅니다. 200에 빈 값을 보내는 것보다 결과를 정확히 알릴 수 있습니다.'},
  {l:16,d:['p','응답'],v:{요청:'POST /api/patients'},n:'새 환자를 등록하는 경우입니다.'},
  {l:17,v:{saved:'Patient{id=12, name="최수아"}'},n:'저장 후 DB가 번호 12를 붙였다고 가정합니다.'},
  {l:19,v:{응답:'201 Created, Location: /api/patients/12'},n:'생성 성공을 뜻하는 201과 새 자원 주소를 보냅니다.'}]),
 quiz:[{k:'pick',q:'GET /api/patients/99에서 해당 환자가 없을 때 알맞은 상태 코드는?',opts:['200','404','500'],a:1,ex:'요청한 자원이 없으면 404 Not Found입니다.'},
  {k:'pick',q:'새 자원을 만들었을 때 주로 쓰는 상태 코드는?',opts:['201 Created','204 No Content','302 Found'],a:0,ex:'201은 생성 성공, 204는 성공했지만 본문 없음, 302는 다른 주소로 이동입니다.'},
  {k:'pick',q:'필수 값이 빠진 잘못된 요청일 때는?',opts:['400 Bad Request','401 Unauthorized','500 Internal Server Error'],a:0,ex:'400은 요청이 잘못된 경우, 401은 인증(로그인)이 안 된 경우, 403은 권한이 없는 경우, 500은 서버 내부 오류입니다.'}],
 iq:'HTTP 상태 코드 중 자주 쓰는 것을 설명해 주세요.',
 iv:'2xx는 성공으로, 200 OK와 새 자원을 만들었을 때의 201 Created가 있습니다. 4xx는 클라이언트 쪽 문제로, 400은 잘못된 요청, 401은 인증 필요, 403은 권한 없음, 404는 자원이 없음입니다. 5xx는 서버 쪽 문제로, 500은 서버 내부 오류입니다. Spring에서는 ResponseEntity로 상황에 맞는 상태 코드와 본문을 함께 돌려줄 수 있습니다.'}
];
