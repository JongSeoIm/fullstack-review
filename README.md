# fullstack-review

> 풀스택 자바(Spring) 과정에서 배운 코드를 바탕으로 만든 복습용 코드 연습 웹페이지

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111" alt="JavaScript">
  <img src="https://img.shields.io/badge/sql.js-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="sql.js">
</p>

- 진행 기간: 2026.12
- 참여 인원: 1명(개인 프로젝트)

**바로 보기:** https://lahmless.github.io/fullstack-review/

<table align="center">
  <thead>
    <tr><th width="400">실행 따라가기</th><th width="400">Spring 요청 흐름</th><th width="400">SQL 실습</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><img width="100%" src="docs/images/lesson-trace.png" alt="트랜잭션 레슨의 실행 따라가기 화면"></td><td align="center"><img width="100%" src="docs/images/spring-flow.png" alt="글 등록 요청 흐름 화면"></td><td align="center"><img width="100%" src="docs/images/sql.png" alt="SQL 실습 화면"></td></tr>
  </tbody>
</table>

## 구성

- **레슨 25개**: Java 기초, 객체지향, 컬렉션·예외, JDBC, MyBatis, Spring 핵심, REST API
- **레슨 진행**: 개념 → 코드 읽기(줄별 설명) → 실행 따라가기(변수 값 변화) → 연습 문제 → 면접 답변
- **Spring 요청 흐름**: 글 목록 조회·글 등록 요청이 Controller → Service → Mapper → XML → DB로 가는 과정을 단계별로 표시
- **SQL 실습 9문제**: 환자·약품·처방 예제 테이블로 SELECT부터 JOIN, 서브쿼리, HAVING까지 브라우저에서 실행
- **용어 정리 83개**: 6개 분류, 관련 레슨 링크

## 실행

위 링크로 바로 열거나, 저장소를 내려받아 `index.html`을 브라우저로 열면 됩니다. 별도 설치나 서버가 필요 없습니다.

## 파일 구조

```text
fullstack-review/
├── index.html          # 화면 뼈대
├── css/style.css       # 스타일
└── js/
    ├── data/
    │   ├── lessons.js  # 레슨 25개
    │   ├── flow.js     # Spring 요청 흐름
    │   ├── sql.js      # SQL 실습 문제와 예제 테이블
    │   └── terms.js    # 용어 정리
    └── app.js          # 목차, 레슨 화면, 실행 따라가기, 채점, SQL 실행, 진도 저장
```

## 제한 사항

- SQL 실습은 [sql.js](https://github.com/sql-js/sql.js)(SQLite)를 CDN에서 불러오므로 인터넷 연결이 필요합니다.
- 학습 진도는 브라우저 localStorage에 저장되어, 다른 브라우저나 기기와 공유되지 않습니다.
- 예제의 환자·약품·처방 데이터는 연습용 가상 데이터입니다.

---

© 2026 Jong Seo Im. All rights reserved. 자세한 내용은 [LICENSE](LICENSE)를 참고하세요.
