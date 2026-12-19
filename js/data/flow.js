// Copyright (c) 2026 Jong Seo Im. All rights reserved.
/* Spring 요청 흐름: 게시판 글 목록 조회·글 등록 */
const F={
 browser:{t:'브라우저',role:'사용자 화면',lang:null},
 ctrl:{t:'BoardController.java',role:'요청 받기',lang:'java',code:`@Controller
@RequestMapping("/board")
public class BoardController {

    @Autowired
    private BoardService boardService;

    @GetMapping("/list")
    public String list(Model model) {
        List<BoardDto> list = boardService.getList();
        model.addAttribute("list", list);
        return "board/list";
    }

    @PostMapping("/write")
    public String write(BoardDto dto) {
        boardService.write(dto);
        return "redirect:/board/list";
    }
}`},
 svc:{t:'BoardService.java',role:'업무 처리',lang:'java',code:`@Service
public class BoardService {

    @Autowired
    private BoardMapper boardMapper;

    public List<BoardDto> getList() {
        return boardMapper.selectList();
    }

    @Transactional
    public void write(BoardDto dto) {
        boardMapper.insertBoard(dto);
    }
}`},
 mapper:{t:'BoardMapper.java',role:'SQL 연결 약속',lang:'java',code:`@Mapper
public interface BoardMapper {
    List<BoardDto> selectList();
    int insertBoard(BoardDto dto);
}`},
 xml:{t:'BoardMapper.xml',role:'실제 SQL',lang:'xml',code:`<mapper namespace="com.hk.board.mapper.BoardMapper">

  <select id="selectList" resultType="BoardDto">
    SELECT seq, id, title, regdate
    FROM hkboard
    ORDER BY seq DESC
  </select>

  <insert id="insertBoard" parameterType="BoardDto">
    INSERT INTO hkboard (id, title, content, regdate)
    VALUES (#{id}, #{title}, #{content}, NOW())
  </insert>
</mapper>`},
 db:{t:'hkboard 테이블',role:'MariaDB',lang:'sql',code:`CREATE TABLE hkboard (
  seq     INT AUTO_INCREMENT PRIMARY KEY,
  id      VARCHAR(20),
  title   VARCHAR(100),
  content TEXT,
  regdate DATETIME
);`}
};
const today=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
const ROWS=[[3,'kim','점검 일정 공지','2026-12-10'],[2,'lee','약품 코드 변경 안내','2026-12-08'],[1,'park','첫 글입니다','2026-12-01']];
const NEWROW=[4,'hong','처방 화면 오류 문의',today];
const SC=[
{t:'글 목록 조회',steps:[
 {p:'browser',req:'GET /board/list',view:'wait',n:'사용자가 게시판 메뉴를 누르면 브라우저가 서버로 GET 요청을 보냅니다. Spring의 DispatcherServlet이 이 요청을 가장 먼저 받아, 주소에 맞는 Controller를 찾습니다.'},
 {p:'ctrl',l:[1,7,8],n:'@RequestMapping("/board") + @GetMapping("/list") = /board/list. 그래서 이 list 메서드가 요청을 받습니다. Model은 화면으로 넘길 데이터를 담는 상자입니다.'},
 {p:'ctrl',l:[4,5,9],n:'Controller는 DB를 직접 다루지 않고 Service에 일을 맡깁니다. boardService는 @Autowired로 Spring이 넣어 준 객체입니다(DI).'},
 {p:'svc',l:[6,7],n:'Service는 업무 처리를 맡는 곳입니다. 목록 조회는 따로 처리할 규칙이 없어서 바로 Mapper를 부릅니다.'},
 {p:'mapper',l:[0,1,2],n:'Mapper는 인터페이스라 구현 코드가 없습니다. 메서드 이름 selectList가 XML의 SQL과 연결되는 열쇠입니다.'},
 {p:'xml',l:[0,2,3,4,5,6],n:'namespace가 인터페이스 전체 이름과 같고, id="selectList"가 메서드 이름과 같아서 연결됩니다. MyBatis가 이 SQL을 실행합니다.'},
 {p:'db',l:[0,1,2,3,4,5,6],rows:'read',n:'hkboard 테이블에서 행을 읽어 옵니다. ORDER BY seq DESC라서 최신 글(번호가 큰 글)부터 나옵니다.'},
 {p:'xml',l:[2],n:'resultType="BoardDto": 결과 한 행이 BoardDto 객체 하나로 바뀝니다. 여러 행이므로 List<BoardDto>가 되어 Service → Controller로 돌아갑니다.'},
 {p:'ctrl',l:[10,11],n:'model에 list를 담고 "board/list"를 돌려주면, templates/board/list.html(Thymeleaf)이 이 데이터로 화면을 그립니다.'},
 {p:'browser',req:'GET /board/list',view:'list',n:'완성된 HTML이 브라우저로 돌아와 글 목록이 보입니다. 요청 하나가 Controller → Service → Mapper → XML → DB를 거쳐 다시 돌아왔습니다.'}]},
{t:'글 등록',steps:[
 {p:'browser',req:'POST /board/write\nid=hong&title=처방 화면 오류 문의&content=…',view:'form',n:'글쓰기 화면에서 [등록]을 누르면 폼 입력값이 POST 요청 본문에 담겨 서버로 갑니다.'},
 {p:'ctrl',l:[14,15],n:'@PostMapping("/write")가 받습니다. 폼 입력의 name(id, title, content)과 BoardDto 필드 이름이 같으면 Spring이 값을 자동으로 채워 dto를 만들어 줍니다.'},
 {p:'ctrl',l:[16],n:'이번에도 Controller는 Service에 등록을 맡깁니다.'},
 {p:'svc',l:[10,11,12],n:'@Transactional: 이 메서드 안의 DB 작업을 하나로 묶습니다. 중간에 오류가 나면 전부 되돌려(rollback) 데이터가 반쯤만 저장되지 않게 합니다.'},
 {p:'mapper',l:[3],n:'insertBoard 메서드가 XML의 id="insertBoard"와 연결됩니다. 돌려주는 int는 저장된 행 수(1)입니다.'},
 {p:'xml',l:[8,9,10,11],n:'#{title}은 dto.getTitle() 값을 PreparedStatement의 ? 자리에 안전하게 넣습니다. 그래서 입력값으로 SQL을 조작하는 SQL 인젝션을 막을 수 있습니다.'},
 {p:'db',l:[1],rows:'insert',n:'새 행이 저장됩니다. seq는 AUTO_INCREMENT라 DB가 다음 번호(4)를 자동으로 붙이고, regdate는 NOW()로 현재 시각이 들어갑니다.'},
 {p:'ctrl',l:[17],n:'"redirect:/board/list": 화면을 바로 그리지 않고 목록 주소로 다시 이동하라고 브라우저에 알려 줍니다. 그래야 새로고침해도 같은 글이 중복 등록되지 않습니다(PRG 패턴).'},
 {p:'browser',req:'GET /board/list',view:'listNew',n:'브라우저가 목록을 다시 요청하고, 방금 등록한 글이 맨 위에 보입니다.'}]}
];
const FQ=[{k:'pick',q:'Mapper 인터페이스의 selectList()는 XML의 무엇과 연결되나요?',opts:['<select id="selectList">','resultType','테이블 이름'],a:0,ex:'namespace는 인터페이스 전체 이름, 각 SQL의 id는 메서드 이름과 같아야 연결됩니다.'},{k:'pick',q:'#{title}과 ${title}의 차이로 맞는 것은?',opts:['#{}는 값을 안전하게 넣어 SQL 인젝션을 막는다','둘은 완전히 같다','${}가 더 안전하다'],a:0,ex:'#{}는 PreparedStatement처럼 값을 따로 넣고, ${}는 글자를 그대로 SQL에 끼워 넣어 위험할 수 있습니다.'},{k:'pick',q:'글 등록 후 "redirect:/board/list"를 쓰는 이유는?',opts:['새로고침해도 같은 글이 중복 등록되지 않게 하려고','화면을 더 빨리 그리려고','트랜잭션을 시작하려고'],a:0,ex:'POST 결과 화면에서 새로고침하면 같은 요청이 다시 전송됩니다. 목록 주소로 다시 이동(GET)시키면 이를 막을 수 있습니다.'},{k:'pick',q:'Controller가 DB를 직접 다루지 않고 Service에 맡기는 이유는?',opts:['역할을 나눠 고치기 쉽고, 트랜잭션을 업무 단위로 묶기 위해','Controller에서는 Java 코드를 쓸 수 없어서','속도가 빨라서'],a:0,ex:'요청 받기(Controller), 업무 처리(Service), DB 접근(Mapper)을 나누면 한 곳을 고쳐도 다른 곳에 영향이 적습니다.'}];
