// Poker: No-Limit Texas Hold'em, aimed at beating the live $1/$2 cash games
// in Las Vegas (asked for on 2026-12-18). Stage ids p0..p5; topic ids are what
// mastery is tracked against. `gate` is the stage's pass criterion, as in the
// career roadmaps: the professor marks it passed (state.passed) once it's met.

export const poker = {
  goal: {
    ko: "베가스 라이브 $1/$2 홀덤 캐시 게임에서 이기는 실력",
    en: "Beat the live $1/$2 No-Limit Hold'em cash games in Las Vegas",
  },
  stages: [
    {
      id: "p0",
      name: { ko: "규칙과 테이블", en: "Rules and the table" },
      gate: {
        ko: "족보 비교, 베팅 순서, 포지션 이름을 망설임 없이 맞힌다.",
        en: "Ranks any two hands, follows the betting order and names every position without hesitation.",
      },
      topics: [
        { id: "pk-hands", ko: "족보와 핸드 비교(키커, 스플릿)", en: "Hand rankings, kickers, split pots" },
        { id: "pk-betting", ko: "블라인드, 스트리트, 액션(체크·콜·레이즈), 최소 레이즈", en: "Blinds, streets, actions, minimum raises" },
        { id: "pk-positions", ko: "포지션(UTG~BB)과 포지션이 중요한 이유", en: "Positions (UTG to BB) and why position matters" },
        { id: "pk-live", ko: "라이브 카지노 절차: 바이인, 스트링 벳, 레이크, 팁", en: "Live casino procedure: buy-in, string bets, rake, tipping" },
      ],
    },
    {
      id: "p1",
      name: { ko: "프리플롭", en: "Preflop" },
      gate: {
        ko: "포지션별 오픈·콜·3벳·폴드를 차트 없이 80% 이상 맞힌다.",
        en: "Picks open, call, 3-bet or fold by position correctly 80%+ of the time without a chart.",
      },
      topics: [
        { id: "pk-open", ko: "포지션별 오픈 레인지와 오픈 사이즈(라이브 $1/$2 기준)", en: "Opening ranges and sizes by position (live $1/$2)" },
        { id: "pk-vs-open", ko: "레이즈를 만났을 때: 콜, 3벳, 폴드", en: "Facing a raise: call, 3-bet or fold" },
        { id: "pk-limpers", ko: "림퍼가 있을 때 아이솔레이트", en: "Isolating limpers" },
        { id: "pk-3bet-pots", ko: "3벳·4벳 팟 대응", en: "Playing 3-bet and 4-bet pots" },
      ],
    },
    {
      id: "p2",
      name: { ko: "포커 수학", en: "Poker math" },
      gate: {
        ko: "아웃츠, 팟 오즈, 필요 에퀴티를 30초 안에 암산하고 콜/폴드를 맞힌다.",
        en: "Counts outs, pot odds and required equity in their head within 30 seconds and makes the right call/fold.",
      },
      topics: [
        { id: "pk-outs", ko: "아웃츠와 2·4 법칙", en: "Outs and the rule of 2 and 4" },
        { id: "pk-pot-odds", ko: "팟 오즈와 필요 에퀴티", en: "Pot odds and required equity" },
        { id: "pk-ev", ko: "기댓값(EV)으로 판단하기", en: "Deciding by expected value (EV)" },
        { id: "pk-implied", ko: "임플라이드 오즈와 리버스 임플라이드 오즈", en: "Implied and reverse implied odds" },
        { id: "pk-combos", ko: "콤보 세기와 블로커", en: "Counting combos and blockers" },
      ],
    },
    {
      id: "p3",
      name: { ko: "포스트플롭", en: "Postflop" },
      gate: {
        ko: "플롭부터 리버까지 한 핸드를 상대 레인지를 근거로 설명하며 플레이한다.",
        en: "Plays a hand from flop to river, justifying each action from the opponent's range.",
      },
      topics: [
        { id: "pk-cbet", ko: "컨티뉴에이션 벳과 보드 텍스처", en: "Continuation bets and board texture" },
        { id: "pk-value", ko: "밸류 벳: 얼마나 얇게, 얼마나 크게", en: "Value betting: how thin, how big" },
        { id: "pk-bluff", ko: "블러프와 세미 블러프, 언제 포기할지", en: "Bluffs, semi-bluffs and when to give up" },
        { id: "pk-ranges", ko: "레인지로 생각하기, 핸드 리딩", en: "Thinking in ranges, hand reading" },
        { id: "pk-sizing", ko: "벳 사이징과 SPR", en: "Bet sizing and SPR" },
      ],
    },
    {
      id: "p4",
      name: { ko: "라이브 저액 공략", en: "Beating live low stakes" },
      gate: {
        ko: "주어진 상대 유형에 맞춰 이론(GTO)에서 벗어나는 착취 플레이를 고르고 이유를 댄다.",
        en: "Chooses the exploitative deviation for a given opponent type and explains why.",
      },
      topics: [
        { id: "pk-player-types", ko: "상대 유형 읽기(루즈·패시브, 타이트·어그레시브, 콜링 스테이션)", en: "Reading player types (loose-passive, TAG, calling station)" },
        { id: "pk-exploit", ko: "관광객 위주 테이블에서 착취하기", en: "Exploiting a recreational, tourist-heavy pool" },
        { id: "pk-tells", ko: "라이브 텔과 베팅 패턴", en: "Live tells and betting patterns" },
        { id: "pk-bankroll", ko: "뱅크롤, 분산, 틸트 관리", en: "Bankroll, variance and tilt" },
      ],
    },
    {
      id: "p5",
      name: { ko: "실전 핸드 리뷰", en: "Full-hand review" },
      gate: {
        ko: "실제 같은 핸드 세 개를 스트리트마다 맞게 결정하고, 실수를 스스로 찾아낸다.",
        en: "Gets every street right in three realistic hands and finds their own mistakes.",
      },
      topics: [
        { id: "pk-hand-review", ko: "핸드 히스토리 복기", en: "Hand history review" },
        { id: "pk-session", ko: "세션 계획과 테이블 고르기", en: "Session planning and table selection" },
      ],
    },
  ],
};
