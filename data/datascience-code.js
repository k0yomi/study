// 데이터 과학 — 코드로 보기(수업 코드 + 작동 + 실행 결과) · 시험 직전 총정리 · 코드 읽기 실전 문제
// datascience.js 다음에 로드. 코드는 수업 자료(노트02, 통합자료집, 수업 사이트) 그대로.
(() => {
const D = window.STUDY_DATA.datascience;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/(#[^\n]*)/g, '<span class="cm">$1</span>').replace(/\*/g, "&#42;").replace(/\[/g, "&#91;").replace(/\]/g, "&#93;");
const C = (code, out) => `<pre class="code">${esc(code)}</pre>` + (out != null ? `<pre class="out">${esc(out)}</pre>` : "");
const W = (title, body) => `<div class="codewalk"><h4>💻 ${title}</h4>${body}</div>`;
const T = {}; D.units.forEach(u => u.topics.forEach(t => T[t.id] = t));
const addGens = (id, ...g) => { T[id].gens = [...new Set([...(T[id].gens || []), ...g])]; };

/* ---------------- 코드로 보기 ---------------- */
const CODE = {
"ds-ai": W("코드로 보면 — 모델·학습·예측 세 단어 (자료집 4.2)", `
${C(`모델 = LogisticRegression(max_iter=1000)    # 모델 만들기 (학생 준비)
트리 = DecisionTreeClassifier(max_depth=2)   # 다른 모델도 만드는 법은 같다
모델.fit(문제, 정답)                          # 학습(훈련) = "공부해!"
모델.predict(새_문제)                         # 예측 = "시험 봐!" → 답(종류 이름)
모델.predict_proba(새_문제)                   # 예측을 확률로`)}
<p>사이킷런은 모델 이름만 바꾸면 사용법(만들기 → fit → predict)이 전부 같다. 머신러닝은 사람이 if 문으로 규칙을 적는 대신, fit으로 데이터에서 규칙(모델)을 찾는다.</p>`),

"ds-learn": W("코드로 보면 — 특성(X)과 정답(y) (자료집 코드 4-3·4-4)", `
${C(`특성 = 음료[['당도', '카페인', '칼로리', '가격', '탄산']]   # 문제 = 특성(X), 숫자 5개
정답 = 음료['종류']                                       # 답 = 타깃(y), 레이블
모델.fit(특성, 정답)        # 지도 학습: 항상 (문제, 정답)을 짝으로 준다
print(모델.predict(특성[:1]))`, `['탄산음료']`)}
<ul><li>지도 학습은 fit에 <b>정답까지</b> 준다. 비지도 학습(군집)은 정답 없이 특성만 주고 비슷한 것끼리 묶는다.</li>
<li>답이 '탄산음료' 같은 <b>이름</b>이면 분류, 1,350원 같은 <b>숫자</b>면 회귀. 이번 학기 코드(로지스틱 회귀·결정 트리)는 모두 분류.</li></ul>`),

"ds-list": W("코드로 보기 — 리스트 꺼내기·자르기·돌리기", `
${C(`fruits = ['사과', '바나나', '체리', '포도', '수박']
print(fruits[0], fruits[-1])   # 맨 앞(0번), 맨 뒤(-1번)
print(fruits[1:4])             # 눈금 1부터 4까지 → 1, 2, 3번
print(len(fruits))             # 칸의 개수`, `사과 수박
['바나나', '체리', '포도']
5`)}
<ul><li>fruits[1:4]는 4 − 1 = <b>3개</b>. 4번(수박)은 빠진다.</li><li>fruits[5]는 없는 칸 → IndexError (번호는 0~4)</li></ul>
${C(`subjects = ['국어', '영어', '수학', '과학', '사회']
score    = [90, 85, 77, 100, 60]
for i in range(len(score)):       # i = 0, 1, 2, 3, 4
    if score[i] < 80:             # 80점 미만인 칸만
        print(subjects[i], score[i])`, `수학 77
사회 60`)}
<p>같은 인덱스끼리 짝: subjects[2]와 score[2]가 '수학 77'. i가 0부터 len−1까지 바뀌며 모든 칸을 돈다.</p>
${C(`table = [[90, 85, 77],    # 0행: 지민 (국어, 영어, 수학)
         [60, 95, 80],    # 1행: 서준
         [100, 72, 65],   # 2행: 하은
         [58, 88, 92]]    # 3행: 도윤
print(table[2][0])        # 2행을 꺼내고 → 그 줄의 0번 칸
print(table[0][:2])       # 0행의 앞 두 칸
total = 0
for row in table:              # 한 줄(학생)씩 꺼내서
    total = total + row[2]     # 그 줄의 2번 칸(수학)만 더함
print(total)`, `100
[90, 85]
314`)}
<p>77 + 80 + 65 + 92 = 314 → <b>수학(2열) 합계</b>. 열을 모으려면 이렇게 행마다 같은 칸을 꺼내야 한다. 3차원 school[1][2][0] = 2반 → 3번 학생 → 국어.</p>`),

"ds-numpy": W("코드로 보기 — 배열 만들기·조건으로 고르기·2차원 (자료집 코드 2-2~2-4)", `
${C(`import numpy as np                      # 숫자 배열 도구, 별명 np
점수 = np.array([80, 95, 72, 88, 60])   # 리스트 → 넘파이 배열
print('모양:', 점수.shape)              # 몇 개짜리? (속성, 괄호 X)
print('평균:', 점수.mean())             # 평균 (메서드, 괄호 O)
print('전부 +5:', 점수 + 5)             # 모든 값에 한꺼번에 +5`, `모양: (5,)
평균: 79.0
전부 +5: [ 85 100  77  93  65]`)}
<ul><li>(80+95+72+88+60) ÷ 5 = 395 ÷ 5 = 79 → 나눗셈이라 <b>79.0</b></li><li>점수 + 5는 새 배열, 원래 점수는 그대로. 리스트였다면 TypeError</li></ul>
${C(`print(점수[0], 점수[-1])     # 첫 번째, 마지막
print(점수[1:4])             # 1, 2, 3번 (4번 제외)
print(점수 > 80)             # 각 값에 "80보다 커?"
print(점수[점수 > 80])       # True 자리 값만`, `80 60
[95 72 88]
[False  True False  True False]
[95 88]`)}
<p>조건으로 고르기는 <b>① 마스크(True/False 배열) → ② True인 자리만</b>. 80은 '80보다 크다'가 아니라 빠진다.</p>
${C(`표 = np.array([[170, 62], [158, 48], [181, 75]])   # 3명의 [키, 몸무게]
print('모양:', 표.shape)       # (줄 수, 칸 수)
print('첫째 줄:', 표[0])       # 0번 줄 전체
print('키만:', 표[:, 0])       # 모든 줄의 0번 칸
print(표[1, 0])                # 1번 줄의 0번 칸`, `모양: (3, 2)
첫째 줄: [170  62]
키만: [170 158 181]
158`)}
<p>(3, 2) = 3줄(사람) × 2칸(키·몸무게). <b>[줄, 칸]</b> 순서, 콜론(:) 하나 = 전부.</p>`),

"ds-axis": W("코드로 보기 — np.sum과 axis (수업 사이트)", `
${C(`import numpy as np
scores = np.array([[7, 5, 9, 8],      # 민지 (국어, 영어, 수학, 정보)
                   [4, 8, 6, 9],      # 서준
                   [9, 6, 3, 10]])    # 하윤
print(scores.shape)              # (학생, 과목)
print(np.sum(scores, axis=0))    # 학생 칸을 눌러 없앰 → 과목별 합계
print(np.sum(scores, axis=1))    # 과목 칸을 눌러 없앰 → 학생별 총점
print(np.sum(scores))            # 전체 합`, `(3, 4)
[20 19 18 27]
[29 27 28]
84`)}
<ul><li>axis=0 → (3, 4)에서 3이 사라져 (4,) — 국어 7 + 4 + 9 = 20</li><li>axis=1 → 4가 사라져 (3,) — 민지 7 + 5 + 9 + 8 = 29</li>
<li>2학기 표를 겹친 (2, 3, 4) 배열에 axis=0 → (3, 4) = 1년 합계, 과목은 이제 axis=2(= -1)</li></ul>`),

"ds-data": W("코드로 보기 — 매점 음료 데이터 만들기 (자료집 코드 4-2)", `
${C(`import numpy as np
import pandas as pd
np.random.seed(42)                      # 씨앗: 누가 실행해도 같은 난수
기준 = {'생수': [0.2, 0, 1, 800, 0],     # 딕셔너리: 음료 이름 → 기준값
        '이온음료': [6.0, 0, 25, 1200, 0],
        '탄산음료': [11.0, 10, 45, 1500, 1],
        '커피': [7.0, 70, 35, 1800, 0],
        '초코우유': [10.0, 8, 80, 1300, 0]}
행 = []                                  # 한 줄씩 담을 빈 리스트
for 이름, (당, 카, 칼, 가, 탄) in 기준.items():   # 음료 5종을 하나씩
    for _ in range(50):                          # 종류마다 50개
        행.append([round(max(0, 당 + np.random.normal(0, 2.8)), 1),   # 기준값 + 잡음
                   round(max(0, 카 + np.random.normal(0, 15)), 1),
                   round(max(0, 칼 + np.random.normal(0, 18)), 1),
                   int(round((가 + np.random.normal(0, 350)) / 50) * 50),   # 50원 단위
                   탄, 이름])
음료 = pd.DataFrame(행, columns=['당도', '카페인', '칼로리', '가격', '탄산', '종류'])
음료 = 음료.sample(frac=1, random_state=42).reset_index(drop=True)   # 순서 섞기
print('데이터 크기:', 음료.shape)`, `데이터 크기: (250, 6)`)}
<ol><li><b>기준값 + 잡음</b>: np.random.normal(0, 2.8) = 평균 0, 표준편차 2.8인 정규분포에서 뽑은 작은 흔들림</li>
<li>max(0, …)는 음수를 0으로 막고, round(…, 1)은 소수 한 자리</li>
<li>5종 × 50개 = <b>250줄</b>, 열은 특성 5 + 종류 1 = <b>6</b> → (250, 6)</li>
<li>sample(frac=1)로 섞지 않으면 앞 50줄이 전부 생수 → 시험용 데이터에 한 종류만 몰림</li></ol>`),

"ds-prob": W("코드로 보기 — 표준화 + 확률로 답하는 분류 (자료집 코드 4-3)", `
${C(`from sklearn.linear_model import LogisticRegression   # 확률로 답하는 분류 모델
from sklearn.preprocessing import StandardScaler      # 표준화 도구
특성 = StandardScaler().fit_transform(음료[['당도','카페인','칼로리','가격','탄산']])
모델 = LogisticRegression(max_iter=1000).fit(특성, 음료['종류'])   # (문제, 정답)으로 공부
print(모델.classes_)                          # 클래스 이름과 그 순서
print(모델.predict_proba(특성[:1]).round(3))  # 첫 번째 음료가 각 종류일 확률`, `['생수' '이온음료' '초코우유' '커피' '탄산음료']
[[0.    0.005 0.001 0.005 0.989]]`)}
<ol><li><b>fit_transform</b> = 각 열의 평균·표준편차를 계산해 기억(fit) → (값 − 평균) ÷ 표준편차로 바꿈(transform). 결과는 (250, 5) 넘파이 배열, 열 이름은 사라짐. 가격 2100 → 1.592, 탄산 1 → 2.0</li>
<li><b>fit(특성, 정답)</b>: 순서는 항상 (문제, 정답). max_iter=1000은 고쳐 가는 최대 반복 횟수</li>
<li><b>classes_</b>: fit 후에 생기는 값(끝의 _), <b>가나다순</b> 정렬</li>
<li><b>특성[:1]</b> = 0번 줄을 2차원 (1, 5)로. 특성[0]은 1차원 (5,)라 오류 → 한 개를 물어도 한 줄짜리 표로</li>
<li>읽기: classes_와 위아래로 짝지어 → 0.989는 5번째 = <b>탄산음료</b>(98.9%). 다섯 확률의 합 = 1. predict는 이름만('탄산음료')</li></ol>`),

"ds-tree": W("코드로 보기 — 와인 결정 트리 전체 흐름 (노트02 코드 1~8, 11)", `
${C(`import pandas as pd
wine = pd.read_csv('https://bit.ly/wine_csv_data')   # 데이터 불러오기
wine.info()                              # 건강검진: 몇 행? 빈칸은?
print(wine.describe().round(2))          # 요약 통계`, `RangeIndex: 6497 entries, 0 to 6496
 #   Column   Non-Null Count  Dtype
 0   alcohol  6497 non-null   float64
 1   sugar    6497 non-null   float64
 2   pH       6497 non-null   float64
 3   class    6497 non-null   float64
        alcohol    sugar       pH    class
mean      10.49     5.44     3.22     0.75
min        8.00     0.60     2.72     0.00
max       14.90    65.80     4.01     1.00`)}
<ul><li>4열 모두 6497 non-null → <b>누락값 없음</b>, float64 → 바로 계산 가능</li><li>class 평균 0.75 → 정답이 0(레드)/1(화이트)뿐이라 <b>화이트 75%</b></li><li>sugar 최댓값 65.8은 평균 5.44의 10배 넘음 → <b>이상치</b></li></ul>
${C(`data = wine[['alcohol', 'sugar', 'pH']].to_numpy()   # 특성 3개 (class 제외)
target = wine['class'].to_numpy()                   # 정답
from sklearn.model_selection import train_test_split
train_input, test_input, train_target, test_target = train_test_split(
    data, target, test_size=0.2, random_state=42)   # 80:20으로 나누기
print(train_input.shape, test_input.shape)`, `(5197, 3) (1300, 3)`)}
<p>6497 × 0.2 ≈ 1300(테스트), 나머지 5197(훈련). 특성 3열은 그대로. test_size를 안 쓰면 기본 0.25.</p>
${C(`from sklearn.tree import DecisionTreeClassifier
dt = DecisionTreeClassifier(random_state=42)    # 제한 없는 트리
dt.fit(train_input, train_target)               # 공부
print(dt.score(train_input, train_target))      # 훈련 세트 점수
print(dt.score(test_input, test_target))        # 테스트 세트 점수`, `0.996921300750433
0.8584615384615385`)}
<p>훈련 99.7점 vs 테스트 85.8점 → 간격이 커서 <b>과대적합</b>(깊이 21, 리프 799개).</p>
${C(`from sklearn.tree import plot_tree
plot_tree(dt, max_depth=1, filled=True, feature_names=['alcohol', 'sugar', 'pH'])
# 루트 노드 상자에 적힌 네 줄 ↓`, `sugar <= 4.325
gini = 0.367
samples = 5197
value = [1258, 3939]`)}
<p>질문(참→왼쪽) · 섞인 정도 · 도착한 데이터 수(루트 = 훈련 세트 전체) · [레드, 화이트] 개수(화이트 다수). 왼쪽 자식 [1177, 1745], 오른쪽 자식 [81, 2194](96% 화이트).</p>
${C(`print(dt.feature_importances_)     # alcohol, sugar, pH 순서 (깊이 3 트리)`, `[0.12345626 0.86862934 0.0079144 ]`)}
<p>당도 0.87이 MVP, pH 0.008은 거의 기여 X(빼도 됨 = 특성 선택). <b>합 = 1</b>.</p>
${C(`# 자료집 4.7 — 음료 결정 트리 (표준화 안 함!)
트리 = DecisionTreeClassifier(max_depth=2, random_state=42)   # 질문은 2번까지
트리.fit(음료[['당도','카페인','칼로리']], 음료['종류'])`, `카페인 <= 42.7   gini = 0.8   samples = 250   value = [50, 50, 50, 50, 50]
 ├ 아니요(카페인 많음): value = [0, 1, 0, 50, 0]  → 커피
 └ 예: value = [50, 49, 50, 0, 50] → 당도 <= 3.05?
      ├ 예: [48, 5, 0, 0, 0] → 생수
      └ 아니요: [2, 44, 50, 0, 50] → 초코우유·탄산음료 동점(더 질문 필요)`)}
<p>value 순서는 classes_와 같은 가나다순 [생수, 이온음료, 초코우유, 커피, 탄산음료].</p>`),

"ds-gini": W("코드로 보기 — 지니를 파이썬 계산기로 (노트02 코드 13)", `
${C(`# 루트 노드 value = [1258, 3939], samples = 5197
print(1 - ((1258/5197)**2 + (3939/5197)**2))   # 1 − (레드 비율² + 화이트 비율²)`, `0.3669367279393918`)}
<p>** 는 거듭제곱(제곱). 트리 그림의 gini = 0.367과 일치. <b>시험에서는 이 식(1 − ((1258/5197)² + (3939/5197)²))만 쓰면 된다.</b></p>
<table class="ct"><tr><th>정보 이득 계산기 순서</th><th>식</th></tr><tr><td>① 가중평균 지니</td><td>(2922 × 0.481 + 2275 × 0.069) ÷ 5197</td></tr><tr><td>② 정보 이득</td><td>0.367 − (2922 × 0.481 + 2275 × 0.069) ÷ 5197</td></tr><tr><td>③ 판정</td><td>양수면 나눈 뒤가 더 깔끔 ⭕, 여러 후보 중 가장 큰 질문을 고름(당도 ≤ 4.325 🏆)</td></tr></table>`),

"ds-prune": W("코드로 보기 — 가지치기 (노트02 코드 9)", `
${C(`dt = DecisionTreeClassifier(max_depth=3, random_state=42)   # 질문은 3번까지만!
dt.fit(train_input, train_target)
print(dt.score(train_input, train_target))
print(dt.score(test_input, test_target))`, `0.8454877814123533
0.8415384615384616`)}
<p>바뀐 것은 <b>max_depth=3</b> 하나. 훈련 99.7 → 84.5로 내려갔지만 테스트(84.2)와의 간격이 거의 사라짐 → 과대적합 해결. 트리 그림도 모든 노드를 읽을 수 있게 됨.</p>`),

"ds-fit": W("코드 결과로 진단하기 — 언제나 두 줄을 나란히", `
${C(`print(model.score(train_input, train_target))   # 훈련(문제집) 점수
print(model.score(test_input, test_target))     # 테스트(실제 시험) 점수`, `0.9969   ← 거의 만점
0.8584   ← 간격 큼 → 과대적합`)}
<table class="ct"><tr><th>수업에서 본 실제 결과</th><th>훈련</th><th>테스트</th><th>상태</th></tr>
<tr><td>KNN k=150</td><td>80</td><td>80</td><td>과소적합 (둘 다 낮음)</td></tr><tr><td>KNN k=15</td><td>89</td><td>89</td><td>적정</td></tr><tr><td>KNN k=1</td><td>100</td><td>84</td><td>과대적합</td></tr>
<tr><td>트리 제한 없음</td><td>99.7</td><td>85.8</td><td>과대적합</td></tr><tr><td>트리 max_depth=3</td><td>84.5</td><td>84.2</td><td>간격 사라짐</td></tr>
<tr><td>신경망 놀이터 노이즈 0.30, 8·8</td><td>90%+</td><td>70% 안팎</td><td>과대적합</td></tr></table>`),

"ds-neuron": W("손으로 계산해 보기 — 뉴런 출력", `
<p>계산 순서: ① 입력 × 가중치를 모두 더하고 ② 편향을 더해 합(z)을 구한 뒤 ③ 활성화 함수에 넣는다.</p>
${C(`# 수업 사이트 확인 문제 2
x1, x2 = 1, 0          # 입력
w1, w2 = 2, 3          # 가중치
b = -1                 # 편향
z = w1*x1 + w2*x2 + b  # 2×1 + 3×0 + (−1)
print(z)`, `1`)}
<p>z = 1 → 계단 함수(0보다 크면 1) → <b>출력 1</b>. z가 정확히 0이면 출력 0. 시그모이드라면 σ(1) = 0.731(“1일 확률 73%”).</p>`),

"ds-gd": W("코드로 보기 — 가중치를 고치는 한 줄 (XOR 코드의 3단계)", `
${C(`lr = 0.5            # 학습률: 한 걸음의 크기
W1 -= lr * dW1      # 기울기(dW1)의 반대쪽으로 조금 고치기
b1 -= lr * db1
W2 -= lr * dW2
b2 -= lr * db2`)}
<p><b>w ← w − η × 기울기</b>를 코드로 쓴 것(-=는 '빼서 다시 저장'). 기울기가 음수면 w가 커지고, 양수면 작아진다.</p>
${C(`# 한 걸음 손 계산: x = 2, 정답 1, w = 0.5, b = 0, η = 0.5
z = 0.5 × 2 = 1
p = σ(1) = 0.731
기울기 = (p − 정답) × x = (0.731 − 1) × 2 = −0.538
새 w = 0.5 − 0.5 × (−0.538) = 0.769
새 p = σ(0.769 × 2) = 0.823          # 정답 1에 가까워짐`)}`),

"ds-layers": W("코드로 보기 — 신경망 코드 두 개 (딥러닝 사이트 8절)", `
${C(`# A. numpy로 XOR 배우기: 입력 2개 → 은닉층 뉴런 4개(tanh) → 출력 1개(시그모이드)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)   # 입력
y = np.array([[0], [1], [1], [0]], dtype=float)               # 정답(XOR)
for epoch in range(1, 2001):
    # 1) 순전파: 앞으로 계산해 예측
    h = np.tanh(X @ W1 + b1)              # 은닉층 출력
    p = 1 / (1 + np.exp(-(h @ W2 + b2)))  # 예측(0~1, 시그모이드)
    # 2) 역전파: 가중치마다 오차를 줄이는 방향(기울기)
    dz2 = (p - y) / len(X)                # 출력의 오차
    dz1 = (dz2 @ W2.T) * (1 - h ** 2)     # 그 오차를 은닉층으로 거꾸로
    # 3) 경사 하강법: 기울기 반대쪽으로 고치기
    W1 -= lr * dW1  ...
print("예측:", p.ravel().round(3))`, `에포크 400: 오차 0.0156
에포크 2000: 오차 0.0024
예측: [0.001 0.997 0.997 0.004]
정답: [0. 1. 1. 0.]`)}
<ul><li>세 단계가 매 에포크 반복: <b>순전파 → 역전파 → 경사 하강법</b>. 오차가 줄고 예측이 정답(0, 1, 1, 0)에 가까워짐</li>
<li><b>은닉층 없이</b>(뉴런 하나) 학습하면 오차가 0.6931에서 멈추고 예측이 모두 0.5 → 직선 하나로 XOR을 못 나눔</li></ul>
${C(`# B. scikit-learn으로 원 데이터 비교
from sklearn.neural_network import MLPClassifier
for hidden in [(), (8,), (8, 8)]:        # 은닉층 없음 / 1개(뉴런 8) / 2개(8, 8)
    model = MLPClassifier(hidden_layer_sizes=hidden, activation="tanh",
                          max_iter=2000, random_state=0)
    model.fit(X_train, y_train)
    print(hidden, model.score(X_train, y_train), model.score(X_test, y_test))`, `() 0.65 0.63
(8,) 1.0 1.0
(8, 8) 1.0 1.0`)}
<p>hidden_layer_sizes의 <b>숫자 개수 = 은닉층 수</b>, 각 숫자 = 뉴런 수. 은닉층이 없으면 직선뿐이라 65% 근처. 학습 60% / 시험 40%로 나눠 학습에 안 쓴 데이터로도 점수를 매김.</p>`),

"ds-orange": W("오렌지3 → 파이썬", `
<table class="ct"><tr><th>오렌지3 Neural Network 위젯</th><th>파이썬(사이킷런)으로 쓰면</th></tr>
<tr><td>Neurons in hidden layers: 100</td><td>MLPClassifier(hidden_layer_sizes=(100,))</td></tr>
<tr><td>Neurons in hidden layers: 100, 100</td><td>MLPClassifier(hidden_layer_sizes=(100, 100))</td></tr>
<tr><td>Activation: ReLU · Solver: SGD</td><td>activation='relu', solver='sgd'</td></tr>
<tr><td>Maximal number of iterations: 2000</td><td>max_iter=2000</td></tr></table>
<p>위젯 연결: File → … → Data Sampler(1) → <b>Neural Network</b> → Predictions. 파이썬에서는 입력 변수의 스케일을 맞춘 standard-scaled.csv를 불러와 쓴다.</p>`)
};
Object.entries(CODE).forEach(([id, html]) => { if (T[id]) T[id].concept += html; });

/* 코드 읽기형 자동 문제 연결 */
addGens("ds-numpy", "npops"); addGens("ds-prob", "proba", "stdz"); addGens("ds-tree", "treebox", "featimp", "split");
addGens("ds-gini", "treebox"); addGens("ds-prune", "fitdiag"); addGens("ds-layers", "mlp"); addGens("ds-orange", "mlp");

/* ---------------- 시험 직전 총정리 ---------------- */
D.units.push({
  id: "ds-u6", title: "6. 시험 직전 총정리", pages: "한 장으로 보는 코드·출력·식",
  topics: [{
    id: "ds-final", title: "한 장 총정리 + 섞어 풀기", src: ["n2", "bk1", "bk2", "fit", "dl", "nn"],
    gens: ["npops", "axis", "listidx", "split", "treebox", "featimp", "proba", "gini", "infogain", "fitdiag", "neuron", "gdstep", "mlp", "stdz"],
    ask: "머신러닝 코드와 실행 결과에 대한 설명으로",
    concept: `
<div class="ck"><b>머신러닝 코드는 늘 같은 순서</b> — 불러오기 → 살펴보기 → 나누기 → 모델 만들기 → <b>fit(문제, 정답)</b> → <b>score</b>(훈련·테스트 두 줄) → 고치기 → <b>predict / predict_proba</b> → 그림·중요도</div>
${C(`import pandas as pd                                   # 표 도구
wine = pd.read_csv('https://bit.ly/wine_csv_data')    # 불러오기
wine.info(); wine.describe()                          # 빈칸? 범위? 이상치?
data = wine[['alcohol', 'sugar', 'pH']].to_numpy()    # 특성(문제)
target = wine['class'].to_numpy()                     # 정답
train_input, test_input, train_target, test_target = train_test_split(
    data, target, test_size=0.2, random_state=42)     # 80:20
dt = DecisionTreeClassifier(max_depth=3, random_state=42)   # 모델 (가지치기)
dt.fit(train_input, train_target)                     # 공부
print(dt.score(train_input, train_target), dt.score(test_input, test_target))
print(dt.feature_importances_)                        # 특성 중요도 (합 1)
plot_tree(dt, filled=True, feature_names=['alcohol', 'sugar', 'pH'])`, `0.845 0.842          ← 간격 작음 = 적정
[0.123 0.869 0.008]  ← sugar가 MVP`)}
<table class="ct"><tr><th>출력이 이렇게 나오면</th><th>이렇게 읽는다</th></tr>
<tr><td>.shape → (250, 5)</td><td>데이터 250개(줄) × 특성 5개(칸)</td></tr>
<tr><td>(5,) / (3, 2)</td><td>1차원 5개 / 3줄 2칸. 튜플의 숫자 개수 = 차원 수</td></tr>
<tr><td>np.sum(a, axis=k)</td><td>모양에서 k번째 숫자가 사라짐</td></tr>
<tr><td>train_test_split (test_size=0.2)</td><td>N × 0.2 → 테스트, 나머지 → 훈련, 열 수 그대로 (기본 0.25)</td></tr>
<tr><td>score 두 줄 0.997 / 0.858</td><td>간격 큼 → 과대적합 → max_depth 등으로 가지치기</td></tr>
<tr><td>score 두 줄 0.62 / 0.60</td><td>둘 다 낮음 → 과소적합 → 더 복잡하게·더 오래</td></tr>
<tr><td>classes_ + predict_proba</td><td>위아래로 짝지어 가장 큰 확률 = 예측(가나다순!), 합 1</td></tr>
<tr><td>predict → ['커피']</td><td>가장 확률 높은 종류 이름만</td></tr>
<tr><td>feature_importances_</td><td>클수록 많이 기여, 합 1, 작은 것은 빼도 됨(특성 선택)</td></tr>
<tr><td>노드 상자 4줄</td><td>질문(참→왼쪽) · gini(섞임) · samples(도착 수) · value(클래스별 개수 → 다수로 예측)</td></tr>
<tr><td>hidden_layer_sizes=(8, 8)</td><td>은닉층 2개, 각 뉴런 8개 (2개 이상 = 딥러닝). () = 은닉층 없음 = 직선</td></tr>
<tr><td>describe의 class mean 0.75</td><td>0/1 정답의 평균 = 1인 클래스(화이트)의 비율 75%</td></tr></table>
<div class="tip"><b>식만 쓰는 문제</b> (계산 X)<br>지니 = 1 − ((개수₁/전체)² + (개수₂/전체)²)<br>가중평균 지니 = (왼쪽 개수 × 왼쪽 지니 + 오른쪽 개수 × 오른쪽 지니) ÷ 전체<br>정보 이득 = 부모 지니 − 가중평균 지니<br>표준화 = (값 − 평균) ÷ 표준편차 &nbsp;·&nbsp; 뉴런 = 활성화(w₁x₁ + w₂x₂ + b) &nbsp;·&nbsp; 경사 하강법 w ← w − η × 기울기</div>
<div class="tip"><b>헷갈리는 것 10개</b> ① 인덱스는 0부터, 슬라이스 끝은 빠짐 ② [행][열] ③ axis=0은 세로로 눌러 학생 칸이 사라짐 ④ 리스트 + 5는 오류, 배열 + 5는 전부 더하기 ⑤ 점수 > 80은 True/False 배열 ⑥ LogisticRegression은 분류 ⑦ 결정 트리는 표준화 필요 없음, KNN은 필요 ⑧ 훈련 점수가 내려가도 간격이 줄면 좋아진 것 ⑨ 왼쪽 자식 지니가 부모보다 커도 정보 이득은 양수일 수 있음 ⑩ 활성화 함수 없으면 층을 쌓아도 직선</div>`,
    facts: {
      t: [
        "사이킷런 모델은 fit(문제, 정답)으로 학습하고 score로 정확도를 확인한다.",
        "훈련 점수와 테스트 점수를 나란히 출력해 간격으로 과대적합을 진단한다.",
        "predict_proba의 확률은 classes_ 순서대로 짝지어 읽는다.",
        "train_test_split에서 test_size를 쓰지 않으면 테스트 비율은 0.25이다.",
        "feature_importances_의 값을 모두 더하면 1이다.",
        "hidden_layer_sizes=(8, 8)은 은닉층 2개에 각각 뉴런 8개이다."
      ],
      f: [
        ["train_test_split은 특성(열)의 개수를 절반으로 나눈다.", "데이터(줄)를 훈련/테스트로 나누고, 열 수는 그대로다."],
        ["score가 0.997과 0.858로 나오면 적정 학습이다.", "간격이 커서 과대적합이다."],
        ["predict_proba의 확률은 데이터를 만들 때 적은 순서대로 나온다.", "classes_ 순서(가나다순)로 나온다."],
        ["hidden_layer_sizes=(100, 100)은 은닉층 1개에 뉴런 200개이다.", "은닉층 2개, 각각 100개이다."],
        ["fit에는 (정답, 문제) 순서로 넣는다.", "항상 (문제, 정답) 순서이다."]
      ]
    },
    pools: []
  }]
});

/* ---------------- 코드 읽기 실전 문제 ---------------- */
const Q = [];
const mc = (id, topic, stem, choices, answer, explanation, diff = "중", points = 5, src = ["n2"]) => Q.push({ id, topic, type: "mc", difficulty: diff, points, stem, choices, answer, explanation, sources: src });
const B = s => `<br>`.concat(s);

mc("ds-c01", "ds-numpy", "다음 코드의 실행 결과로 알맞은 것은?" + C(`import numpy as np
점수 = np.array([80, 95, 72, 88, 60])
print('모양:', 점수.shape)
print('평균:', 점수.mean())
print('전부 +5:', 점수 + 5)`),
  ["모양: 5 / 평균: 79 / 전부 +5: [80, 95, 72, 88, 60, 5]", "모양: (5,) / 평균: 79.0 / 전부 +5: [80 95 72 88 60 5]", "모양: (1, 5) / 평균: 79.0 / 전부 +5: [ 85 100 77 93 65]", "모양: (5,) / 평균: 79.0 / 전부 +5: [ 85 100 77 93 65]", "오류(TypeError)가 난다"], 4,
  "shape는 (5,), 평균은 395 ÷ 5 = 79.0(실수), 배열 + 5는 모든 값에 5를 더한다(벡터 연산). 리스트에 + 5를 했다면 오류.", "하", 4, ["bk1"]);
mc("ds-c02", "ds-numpy", "다음 코드의 실행 결과로 알맞은 것은?" + C(`점수 = np.array([80, 95, 72, 88, 60])
print(점수 > 80)
print(점수[점수 > 80])`),
  ["[95 88] / [95 88]", "[False True False True False] / [95 88]", "[False True False True False] / [80 95 88]", "[1 3] / [95 88]", "[95 88] / [False True False True False]"], 2,
  "점수 > 80은 각 값에 물어 만든 True/False 배열(마스크), 점수[마스크]는 True인 자리의 값만 원래 순서대로. 80은 80보다 크지 않아 빠진다.", "중", 5, ["bk1"]);
mc("ds-c03", "ds-numpy", "다음 코드의 실행 결과로 알맞은 것은?" + C(`표 = np.array([[170, 62], [158, 48], [181, 75]])
print(표.shape)
print(표[:, 0])`),
  ["(2, 3) / [170 62]", "(3, 2) / [170 62]", "(6,) / [170 158 181]", "(3, 2) / [62 48 75]", "(3, 2) / [170 158 181]"], 5,
  "(줄 수, 칸 수) = (3, 2). 표[:, 0]은 모든 줄의 0번 칸(키)이라 [170 158 181]. [170 62]는 표[0](0번 줄).", "중", 5, ["bk1"]);
mc("ds-c04", "ds-axis", "다음 코드의 출력은?" + C(`a = np.array([[1, 2],
              [3, 4]])
print(np.sum(a, axis=0))`),
  ["[3 7]", "[4 6]", "10", "[1 2 3 4]", "(2,)"], 2,
  "axis=0 → 세로로 눌러 담아 줄 칸이 사라짐: 1 + 3 = 4, 2 + 4 = 6 → [4 6]. [3 7]은 axis=1(줄마다), 10은 axis 없이.", "하", 4, ["ax"]);
mc("ds-c05", "ds-axis", "점수표(학생 3명 × 과목 4개)로 다음 코드를 실행했다. 출력으로 알맞은 것은?" + C(`scores = np.array([[7, 5, 9, 8],
                   [4, 8, 6, 9],
                   [9, 6, 3, 10]])
print(np.sum(scores, axis=1))`),
  ["[20 19 18 27]", "84", "[29 27 28]", "[7 5 9 8]", "(3,)"], 3,
  "axis=1 → 과목 칸이 사라져 학생별 총점 3개: 7+5+9+8 = 29, 4+8+6+9 = 27, 9+6+3+10 = 28. [20 19 18 27]은 axis=0(과목별 합계).", "중", 5, ["ax"]);
mc("ds-c06", "ds-list", "다음 코드의 출력은?" + C(`table = [[90, 85, 77],
         [60, 95, 80],
         [100, 72, 65],
         [58, 88, 92]]
total = 0
for row in table:
    total = total + row[2]
print(total)`),
  ["252", "308", "314", "340", "92"], 3,
  "row는 한 줄씩, row[2]는 그 줄의 2번 칸 → 77 + 80 + 65 + 92 = 314(세 번째 열의 합). 252는 0행의 합, 308은 0번 열, 340은 1번 열의 합.", "중", 5, ["li"]);
mc("ds-c07", "ds-list", "다음 코드의 출력은?" + C(`subjects = ['국어', '영어', '수학', '과학', '사회']
score    = [90, 85, 77, 100, 60]
for i in range(len(score)):
    if score[i] < 80:
        print(subjects[i], score[i])`),
  ["수학 77 / 사회 60", "국어 90 / 영어 85 / 과학 100", "77 / 60", "수학 / 사회", "사회 60"], 1,
  "i가 0~4로 바뀌며 80 미만인 칸(2번 77, 4번 60)에서 같은 번호의 과목 이름과 점수를 함께 출력한다.", "하", 4, ["li"]);
mc("ds-c08", "ds-data", "매점 음료 데이터를 만드는 코드(음료 5종 × 종류마다 50개, 열은 당도·카페인·칼로리·가격·탄산·종류)의 마지막 줄 <code>print('데이터 크기:', 음료.shape)</code>의 출력은?",
  ["데이터 크기: (6, 250)", "데이터 크기: (250, 5)", "데이터 크기: (50, 6)", "데이터 크기: (250, 6)", "데이터 크기: (5, 50)"], 4,
  "줄 = 음료 5 × 50 = 250, 열 = 특성 5 + 종류 1 = 6 → (250, 6). 모델의 입력(특성)만 고르면 (250, 5).", "하", 4, ["bk2"]);
mc("ds-c09", "ds-data", "다음 코드와 실행 결과에 대한 설명으로 옳은 것은?" + C(`np.random.seed(42); print(np.random.normal(0, 2.8, 3))
np.random.seed(42); print(np.random.normal(0, 2.8, 3))
print(np.random.normal(0, 2.8, 3))`, `[ 1.39 -0.39  1.81]
[ 1.39 -0.39  1.81]
[ 4.26 -0.66 -0.66]`),
  ["세 번째 줄도 씨앗을 심었으므로 앞과 같은 값이 나와야 한다.", "normal(0, 2.8, 3)은 0부터 2.8 사이의 수를 3개 뽑는다.", "42라는 숫자를 써야만 같은 결과가 나온다.", "씨앗을 심으면 컴퓨터가 진짜 우연한 수를 만든다.", "1·2번째 결과가 같은 것은 씨앗을 다시 42로 심었기 때문이다."], 5,
  "씨앗이 같으면 같은 수열이 같은 순서로 나온다. 세 번째 줄은 씨앗을 다시 안 심어 다음 수들이 이어져 나온다. normal(0, 2.8, 3)은 평균 0, 표준편차 2.8인 정규분포에서 3개.", "중", 5, ["bk2"]);
mc("ds-c10", "ds-prob", "다음 코드의 결과 <code>특성</code>에 대한 설명으로 옳은 것은?" + C(`특성 = StandardScaler().fit_transform(음료[['당도','카페인','칼로리','가격','탄산']])`),
  ["(250, 5) 모양의 넘파이 배열이 되고 열 이름은 사라진다.", "열 이름이 그대로 남은 판다스 표이다.", "각 열이 0과 1 두 값으로만 바뀐다.", "정답인 ‘종류’ 열도 함께 표준화된다.", "(250, 6) 모양이다."], 1,
  "fit = 열마다 평균·표준편차 계산, transform = (값 − 평균) ÷ 표준편차로 바꿈. 결과는 넘파이 배열 (250, 5), 열 이름 없음. 종류(정답)는 넣지 않았다.", "중", 5, ["bk2"]);
mc("ds-c11", "ds-prob", "로지스틱 회귀 모델에 음료 한 개의 확률을 물을 때 <code>모델.predict_proba(특성[:1])</code>처럼 [:1]을 쓰는 까닭으로 알맞은 것은?",
  ["첫 번째 열(당도)만 쓰려고", "확률을 소수 첫째 자리까지 보려고", "사이킷런 모델은 2차원(여러 줄짜리 표)을 받으므로, 한 줄짜리 표 (1, 5)로 물어보려고", "음료를 한 개도 빼지 않고 전부 넣으려고", "classes_ 순서를 바꾸려고"], 3,
  "특성[0]은 1차원 (5,)라 오류가 난다. 특성[:1]은 0번 줄을 2차원 (1, 5)로 꺼낸다. 결과 확률도 (1, 5) → 두 겹 대괄호.", "중", 5, ["bk2"]);
mc("ds-c12", "ds-tree", "와인 데이터에 <code>wine.info()</code>를 실행했더니 4개 열 모두 ‘6497 non-null, float64’였다. 이를 통해 알 수 있는 것은?",
  ["레드 와인이 6497병이다.", "빠진 값(누락값)이 하나도 없고, 모두 실수라 바로 계산에 쓸 수 있다.", "모든 값이 0이 아니다.", "데이터를 6497개로 나누어야 한다.", "특성이 6497개이다."], 2,
  "RangeIndex 6497 entries = 6497행. 모든 열이 6497 non-null → 빈칸 없음. float64 → 실수.", "하", 4, ["n2"]);
mc("ds-c13", "ds-tree", "와인 데이터의 <code>describe()</code> 결과에서 class 열(레드 = 0, 화이트 = 1)의 mean이 0.75였다. 이것으로 알 수 있는 것은?",
  ["와인의 평균 알코올 도수가 0.75이다.", "레드 와인이 약 75%이다.", "모델의 정확도가 75%이다.", "화이트 와인이 약 75%이다.", "데이터의 75%가 누락되었다."], 4,
  "정답이 0과 1뿐이라 평균 = 1의 비율 = 화이트 비율.", "하", 4, ["n2"]);
mc("ds-c14", "ds-tree", "다음 코드의 실행 결과로 알맞은 것은?" + C(`print(data.shape)                 # (6497, 3)
train_input, test_input, train_target, test_target = train_test_split(
    data, target, test_size=0.2, random_state=42)
print(train_input.shape, test_input.shape)`),
  ["(5197, 3) (1300, 3)", "(1300, 3) (5197, 3)", "(4872, 3) (1625, 3)", "(5197,) (1300,)", "(6497, 3) (1300, 3)"], 1,
  "테스트 6497 × 0.2 ≈ 1300, 훈련 6497 − 1300 = 5197. 특성 3열은 그대로. (4872, 1625)는 기본값 0.25로 나눈 경우.", "중", 5, ["n2"]);
mc("ds-c15", "ds-prune", "결정 트리를 다음처럼 훈련했더니 실행 결과가 아래와 같았다. 과대적합을 줄이려면 코드를 어떻게 바꾸는 것이 가장 알맞은가?" + C(`dt = DecisionTreeClassifier(random_state=42)
dt.fit(train_input, train_target)
print(dt.score(train_input, train_target))
print(dt.score(test_input, test_target))`, `0.996921300750433
0.8584615384615385`),
  ["random_state=42를 0으로 바꾼다.", "test_size를 0.5로 늘린다.", "특성을 표준점수로 전처리한다.", "max_depth=30을 넣어 트리를 더 깊게 만든다.", "max_depth=3을 넣어 트리의 깊이를 제한한다(가지치기)."], 5,
  "훈련 99.7 vs 테스트 85.8 → 과대적합. max_depth=3으로 가지치기하면 0.845 / 0.842로 간격이 사라진다. 트리는 표준화가 필요 없다.", "중", 5, ["n2"]);
mc("ds-c16", "ds-tree", "깊이 3 트리에서 다음을 실행했다(alcohol, sugar, pH 순서). 옳은 설명은?" + C(`print(dt.feature_importances_)`, `[0.12345626 0.86862934 0.0079144 ]`),
  ["pH가 분류에 가장 크게 기여했다.", "당도(sugar)가 가장 크게 기여했고, 세 값의 합은 1이다.", "세 값의 합은 3이다.", "알코올이 87%를 맡았다.", "중요도가 작은 pH가 가장 중요한 질문이다."], 2,
  "sugar 0.87이 MVP(87%), alcohol 0.12, pH 0.008(거의 기여 X → 특성 선택으로 뺄 수 있음). 합 = 1.", "하", 4, ["n2"]);
mc("ds-c17", "ds-gini", "다음 코드가 계산하는 것은?" + C(`print(1 - ((1258/5197)**2 + (3939/5197)**2))`, `0.3669367279393918`),
  ["루트 노드의 정보 이득", "훈련 세트의 정확도", "왼쪽 자식의 가중평균 지니", "루트 노드(value = [1258, 3939])의 지니 불순도", "화이트 와인의 비율"], 4,
  "1 − (레드 비율² + 화이트 비율²) = 지니 불순도. 트리 그림의 gini = 0.367과 같다. **는 제곱.", "중", 5, ["n2"]);
mc("ds-c18", "ds-tree", "음료 결정 트리(max_depth=2)의 루트 상자가 다음과 같다. 카페인이 70인 음료는 루트에서 어느 쪽으로 가고, 무엇으로 예측되는가? (value는 [생수, 이온음료, 초코우유, 커피, 탄산음료] 순서)" + C(`카페인 <= 42.7
gini = 0.8
samples = 250
value = [50, 50, 50, 50, 50]
 ├ 예(True)      → value = [50, 49, 50, 0, 50]
 └ 아니요(False) → value = [0, 1, 0, 50, 0]`),
  ["왼쪽 → 생수", "왼쪽 → 커피", "오른쪽 → 커피", "오른쪽 → 이온음료", "이 노드에서 탄산음료로 예측"], 3,
  "70 <= 42.7은 거짓 → 오른쪽(아니요). 그 상자는 커피 50, 이온음료 1 → 다수인 커피. 카페인 질문 하나로 커피를 거의 완벽히 골라냈다.", "중", 5, ["bk2"]);
mc("ds-c19", "ds-fit", "KNN으로 같은 데이터를 학습했더니 다음과 같았다. 각 모델의 상태를 바르게 짝지은 것은?" + C(`# (훈련 점수, 테스트 점수)
k=1   → (100, 84)
k=15  → (89, 89)
k=150 → (80, 80)`),
  ["k=1 과대적합 · k=15 적정 · k=150 과소적합", "k=1 적정 · k=15 과대적합 · k=150 과소적합", "k=1 과소적합 · k=15 적정 · k=150 과대적합", "셋 다 적정 (간격이 0~16점)", "k=1 과대적합 · k=15 과소적합 · k=150 적정"], 1,
  "k=1: 훈련만 100, 간격 16 → 과대적합(잡음 점 하나에도 경계가 휨). k=15: 둘 다 높고 같음 → 적정. k=150: 둘 다 낮음 → 과소적합(경계가 뭉툭).", "중", 5, ["fit"]);
mc("ds-c20", "ds-layers", "다음 코드의 실행 결과에 대한 해석으로 가장 알맞은 것은?" + C(`for hidden in [(), (8,), (8, 8)]:
    model = MLPClassifier(hidden_layer_sizes=hidden, activation="tanh",
                          max_iter=2000, random_state=0)
    model.fit(X_train, y_train)          # 원 안(1)과 원 밖(0) 데이터
    print(hidden, model.score(X_train, y_train), model.score(X_test, y_test))`, `() 0.65 0.63
(8,) 1.0 1.0
(8, 8) 1.0 1.0`),
  ["은닉층이 많을수록 반드시 점수가 오른다.", "(8,)은 과대적합 상태이다.", "은닉층 2개인 모델만 원 데이터를 풀 수 있다.", "() 모델은 학습을 2000번 하지 않았다.", "은닉층이 없으면 경계가 직선 하나뿐이라 원 데이터를 잘 못 나눈다."], 5,
  "hidden_layer_sizes=()는 은닉층 없음 → 직선 경계 → 65% 근처. 은닉층 1개(뉴런 8)부터 곡선 경계로 학습·시험 모두 1.00(간격 없음 → 과대적합 아님).", "중", 5, ["dl"]);
mc("ds-c21", "ds-layers", "XOR을 배우는 신경망 코드의 반복문 안에 다음 줄이 있다. 이 줄이 하는 일은?" + C(`W1 -= lr * dW1`),
  ["입력을 넣어 예측을 계산한다(순전파).", "기울기의 반대쪽으로 가중치를 조금 고친다(경사 하강법).", "출력의 오차를 거꾸로 전달한다(역전파).", "예측과 정답의 오차를 잰다.", "학습률을 기울기만큼 줄인다."], 2,
  "w ← w − η × 기울기. 반복문의 세 단계: h = np.tanh(...)·p = ... (순전파) → dz2 = (p − y) ...(역전파) → W1 -= lr * dW1 (경사 하강법).", "중", 5, ["dl"]);
mc("ds-c22", "ds-layers", "XOR 코드에서 은닉층을 없애고 뉴런 하나로만 학습시켰더니 오차가 0.6931에서 멈추고 예측이 모두 0.5가 되었다. 그 까닭은?",
  ["학습률이 너무 작아서", "에포크가 2000번이라 부족해서", "데이터가 4개뿐이라서", "뉴런 하나의 경계는 직선이라 XOR을 선 하나로 나눌 수 없어서", "시그모이드 대신 계단 함수를 써서"], 4,
  "뉴런 하나의 경계 w₁x + w₂y + b = 0은 직선. XOR은 선 하나로 못 나눈다 → 은닉층 + 활성화 함수가 필요.", "중", 5, ["dl"]);
mc("ds-c23", "ds-gd", "뉴런 하나(입력 x = 2, 정답 1, 처음 w = 0.5, b = 0, 학습률 η = 0.5)에서 예측 p = σ(1) = 0.731이 나왔다. w의 기울기가 (p − 정답) × x일 때, 한 걸음 뒤의 새 w는?",
  ["0.231", "0.500", "0.769", "1.038", "1.269"], 3,
  "기울기 = (0.731 − 1) × 2 = −0.538 → 새 w = 0.5 − 0.5 × (−0.538) = 0.769. 기울기가 음수라 w가 커졌고, 새 p = σ(1.538) = 0.823으로 정답에 가까워졌다.", "중", 5, ["dl"]);
mc("ds-c24", "ds-neuron", "x₁ = 1, x₂ = 0, w₁ = 2, w₂ = 3, b = −1인 뉴런(계단 함수: 합이 0보다 크면 1)의 출력은?",
  ["0", "1", "2", "−1", "3"], 2,
  "2×1 + 3×0 + (−1) = 1 → 0보다 크므로 출력 1. (합 1을 그대로 쓰지 않도록 주의)", "하", 4, ["dl"]);
mc("ds-c25", "ds-orange", "교재에서 파이썬으로 신경망 모델을 만들 때 스케일 표준화가 된 standard-scaled.csv를 불러와 쓰는 까닭으로 설명한 것은?",
  ["파일 크기를 줄이려고", "정답(타깃) 변수를 숫자로 바꾸려고", "오렌지3에서는 표준화가 안 되어서", "입력 변수들의 거리 계산이 필요해 스케일을 맞추려고", "은닉층 수를 정하려고"], 4,
  "교재: “신경망 모델은 입력 변수들의 거리 계산이 필요하기 때문에 입력 변수들의 스케일을 조정해야 합니다.” 열마다 크기가 다르면 큰 값이 계산을 독차지한다.", "하", 4, ["nn"]);

D.questions.push(...Q);
})();
