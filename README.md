# 매물 메모 (property-memo)

부동산 매물 상담 내용을 **등록·조회·수정·삭제**할 수 있는 React 기반 SPA(Single Page Application)입니다. 데이터 저장은 Supabase를 사용했습니다.

| 구분 | 주소 |
|---|---|
| 배포 URL | https://property-memo.vercel.app |
| GitHub 저장소 | https://github.com/kwi041172-coder/property-memo |

## 1. 프로젝트 소개

- 매물명, 상태(상담중 / 계약완료 / 보류), 메모 내용을 하나의 "매물 메모"로 관리합니다.
- 이 프로젝트의 중심은 화면 디자인이 아니라 **React의 컴포넌트·상태·이벤트·비동기 렌더링의 흐름**을 구조적으로 구현하는 것입니다.
- 사용자 이벤트가 상태를 바꾸고, 상태가 화면을 바꾸는 흐름을 모든 기능에서 일관되게 적용했습니다.

## 2. 주요 기능

- **목록 조회**: 카드 목록, 상태별 개수 표시
- **상세 조회**: 주소의 `:id`로 1건 조회
- **등록 / 수정**: 하나의 폼 컴포넌트를 공유, 필수값 검증·에러 표시·제출 중 상태·실패 안내
- **삭제**: 확인 단계를 거쳐 삭제 후 목록으로 이동
- **상태 필터 + 검색**: 상태 버튼과 검색어(제목·내용)로 목록을 즉시 걸러냄
- **로딩 / 에러 / 빈 상태**를 모든 데이터 화면에서 동일한 방식으로 처리
- **성공 알림**: 등록·수정·삭제 후 한 번만 표시
- **Not Found 페이지**: 존재하지 않는 주소 접근 시 표시

## 3. 기술 스택

| 구분 | 사용 기술 | 버전 |
|---|---|---|
| UI 라이브러리 | React | 19.3.1 |
| 빌드 도구 | Vite | 8.4.2 |
| 라우팅 | React Router | 7.18.7 |
| 백엔드(데이터) | Supabase (PostgreSQL) / `@supabase/supabase-js` | 2.120.0 |
| 언어 | JavaScript | - |
| 스타일링 | 순수 CSS (`src/index.css`) | - |
| 배포 | Vercel | - |
| 개발 환경 | Node.js | 26.15.0 |

## 4. 실행 방법 (로컬)

### 4-1. 사전 준비

- Node.js LTS 버전과 Git이 설치되어 있어야 합니다.
- Supabase 계정과 프로젝트가 필요합니다. (무료 요금제 가능)

### 4-2. 설치 및 실행

```bash
git clone https://github.com/kwi041172-coder/property-memo.git
cd property-memo
npm install
```

환경변수 파일을 만든 뒤(4-4 참고) 개발 서버를 실행합니다.

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

### 4-3. Supabase 테이블 준비

Supabase 대시보드의 **SQL Editor**에서 아래 SQL을 실행합니다.

```sql
create table public.items (
  id bigint primary key generated always as identity,
  title text not null,
  content text not null,
  status text not null default '상담중'
    check (status in ('상담중', '계약완료', '보류')),
  created_at timestamptz not null default now()
);

alter table public.items enable row level security;

create policy "items_select_all" on public.items
  for select to anon, authenticated using (true);
create policy "items_insert_all" on public.items
  for insert to anon, authenticated with check (true);
create policy "items_update_all" on public.items
  for update to anon, authenticated using (true) with check (true);
create policy "items_delete_all" on public.items
  for delete to anon, authenticated using (true);

grant select, insert, update, delete on table public.items to anon, authenticated;
```

### 4-4. 환경변수 설정

프로젝트 맨 바깥에 `.env` 파일을 만들고 Supabase의 **Project URL**과 **Publishable key**를 입력합니다. 견본은 `.env.example`입니다.

```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

| 변수 | 설명 |
|---|---|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 주소 |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | 브라우저에서 사용하는 공개용 키 |

- `.env`는 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다.
- 환경변수를 바꾼 뒤에는 개발 서버를 다시 시작해야 반영됩니다.

### 4-5. 빌드

```bash
npm run build
```

## 5. 화면(라우트) 구성

| 주소 | 화면 | 설명 |
|---|---|---|
| `/` | HomePage | 서비스 소개와 목록 이동 링크 |
| `/items` | ItemListPage | 목록, 상태 필터, 검색 |
| `/items/new` | ItemNewPage | 등록 폼 |
| `/items/:id` | ItemDetailPage | 상세 조회, 삭제 |
| `/items/:id/edit` | ItemEditPage | 수정 폼 |
| `*` | NotFoundPage | 잘못된 주소 |

모든 화면은 `Layout`(공통 헤더 + `Outlet`) 안에서 표시됩니다.

## 6. 폴더 구조

```
src/
├─ pages/         라우트 단위 화면 (데이터 준비와 조립 담당)
├─ components/    재사용 UI 컴포넌트 (받은 props로 모양만 담당)
├─ hooks/         커스텀 훅 (데이터 조회·알림)
├─ lib/           Supabase 연결, 저장·수정·삭제 요청, 검증, 상수
├─ App.jsx        라우트 정의
├─ main.jsx       진입점 (BrowserRouter 적용)
└─ index.css      전체 스타일
```

## 7. 컴포넌트·훅 설계

### 컴포넌트를 나눈 기준

1. **반복**: 여러 화면에서 같은 모양이 나오면 분리했습니다. (Button, Input, Card, Loading 등)
2. **한 가지 역할**: 컴포넌트 하나는 한 가지 일만 맡도록 했습니다. (StatusBadge는 상태 표시만)
3. **모양과 데이터의 분리**: UI 컴포넌트는 props로 받은 값을 그리기만 하고, 데이터 조회는 페이지와 훅이 맡습니다.

### 재사용 컴포넌트 (`src/components`)

| 컴포넌트 | 주요 props | prop에 따라 달라지는 것 |
|---|---|---|
| Button | variant, loading, disabled, onClick | 색상, "처리 중..." 표시, 비활성화 |
| Input / TextArea / Select | label, value, onChange, error | 입력값, 에러 문구 표시 |
| Card | title, children | 제목과 내용 |
| Loading | message | 로딩 문구 |
| ErrorState | message, onRetry | 에러 문구, 다시 시도 버튼 |
| EmptyState | message, children | 빈 상태 문구, 안내 버튼 |
| DataState | loading, error, isEmpty, onRetry | **로딩/에러/빈 상태/정상**을 하나로 처리 |
| Alert | type, message | 성공·실패 알림 |
| StatusBadge | status | 상태별 색상 |
| ItemCard / ItemList / ItemDetail | item, items | 매물 표시 |
| ItemForm | initialValues, onSubmit, submitting, submitError | 등록·수정 **공용 폼** |
| ItemFilter | status, keyword, counts, onStatusChange, onKeywordChange | 필터 버튼과 검색창 |
| ConfirmDelete | onConfirm, deleting | 삭제 확인 단계 |
| Header / Layout | title | 공통 메뉴와 틀 |

### 커스텀 훅 (`src/hooks`)

| 훅 | 역할 |
|---|---|
| `useItems()` | 목록 조회, `items / loading / error / refetch` 제공 |
| `useItemDetail(id)` | 상세 1건 조회 (id가 바뀌면 다시 조회), 없는 번호·잘못된 id 처리 |
| `useFlashMessage()` | 화면 이동 때 전달된 알림 문구를 한 번만 표시 |

### 그 밖의 모듈 (`src/lib`)

| 파일 | 역할 |
|---|---|
| `supabaseClient.js` | Supabase 연결 (환경변수 누락 시 안내 오류) |
| `itemsApi.js` | 등록 / 수정 / 삭제 요청 (`createItem`, `updateItem`, `deleteItem`) |
| `validateItem.js` | 입력값 검증 |
| `constants.js` | 상태 목록, 글자 수 제한 |

## 8. 상태 관리와 데이터 흐름

### 상태를 둔 위치

| 상태 | 위치 | 이유 |
|---|---|---|
| 목록 데이터, 로딩, 에러 | `useItems` 훅 | 데이터를 가져오는 방법을 한 곳에 모으기 위해 |
| 상세 데이터, 로딩, 에러 | `useItemDetail` 훅 | 상세·수정 화면이 함께 사용 |
| 폼 입력값 | `ItemForm` 내부 | 입력과 검증은 폼 안에서만 필요하고, 등록·수정이 같은 폼을 재사용 |
| 제출 중 여부, 제출 실패 문구 | 각 페이지 | 저장 요청과 화면 이동은 페이지가 책임 |
| 필터·검색어 | `ItemListPage` | 필터 UI와 목록이 **모두** 알아야 하므로 공통 부모로 끌어올림 |
| 삭제 확인창 열림 여부 | `ConfirmDelete` 내부 | 그 부품 안에서만 필요한 화면 모양 정보 |
| 걸러진 목록, 상태별 개수 | state로 저장하지 않고 **계산** (`useMemo`로 재사용) | 계산으로 알 수 있는 값은 state로 만들지 않고, 재료가 바뀔 때만 다시 계산 |

### props와 state

- **state**: 컴포넌트가 스스로 기억하고 바꿀 수 있는 값입니다. 바뀌면 화면이 다시 그려집니다.
- **props**: 부모가 자식에게 전달하는 값입니다. 자식은 읽기만 합니다.
- 데이터는 **부모 → 자식(props)** 으로 내려가고, 사용자 동작은 **자식 → 부모(함수 호출)** 로 올라옵니다.

## 9. 로딩 / 에러 / 빈 상태 처리

모든 데이터 화면(목록, 상세, 수정)은 `DataState` 컴포넌트 하나로 처리합니다.

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너와 안내 문구 |
| 에러 | "요청에 실패했습니다. 다시 시도하세요." + 다시 시도 버튼 |
| 빈 상태 | "표시할 데이터가 없습니다." + 등록 안내 |
| 정상 | 목록 또는 상세 내용 |

- 목록에서는 "데이터가 아예 없음"과 "조건에 맞는 데이터가 없음(조건 초기화 버튼)"을 구분했습니다.
- 존재하지 않는 `/items/99999`는 상세 화면 안의 빈 상태로, 존재하지 않는 `/abcd`는 Not Found 페이지로 처리했습니다.
- 등록·수정·삭제 요청이 실패하면 화면에 실패 안내를 표시하고, 상세 원인은 개발자 도구 Console에 기록합니다.

## 10. 이벤트 → 상태 변경 → 렌더링 변화 지점

| # | 이벤트 | 상태 | 화면 변화 |
|---|---|---|---|
| 1 | 상태 버튼 클릭, 검색어 입력 | `status`, `keyword` | 목록 카드와 "N건 표시" 변경 |
| 2 | 폼 입력 | `values` | 미리보기, 글자 수, 에러 문구 변경 |
| 3 | 저장·수정·삭제 성공 | 화면 이동 + 전달된 알림 | 성공 알림 표시 |
| 4 | 삭제 버튼 클릭 | `open` | 확인창 표시 |
| 5 | "다시 시도" 클릭 | `loading` → 재요청 | 스피너 후 목록 복구 |

## 11. 학습 목표별 정리

### 11-1. 컴포넌트가 왜 필요하고, 어떤 기준으로 쪼갰나

컴포넌트는 화면을 레고 블록처럼 나눠 만들고, 필요한 곳에 다시 끼워 쓰기 위해 필요합니다. 버튼, 입력창, 로딩 표시처럼 여러 화면에 똑같이 나오는 모양을 화면마다 따로 만들면 하나를 고칠 때 전부 찾아서 고쳐야 합니다. 저는 세 가지 기준으로 나눴습니다. 첫째, 여러 곳에서 반복되는 모양은 따로 뺐습니다(Button, Input, Card). 둘째, 컴포넌트 하나는 한 가지 일만 하게 했습니다(StatusBadge는 상태 색만 담당). 셋째, 모양만 그리는 UI 컴포넌트와 데이터를 준비하는 페이지를 섞지 않았습니다. 그 결과 등록과 수정 화면이 `ItemForm` 하나를 같이 쓰고, 로딩·에러·빈 상태는 `DataState` 하나로 모든 화면에서 처리합니다.

### 11-2. props와 state의 차이, 상태를 어디에 두었나

props는 부모가 자식에게 넘겨주는 값이고 자식은 읽기만 합니다. state는 컴포넌트가 스스로 기억하는 값이고, 바뀌면 화면이 다시 그려집니다. 예를 들어 `ItemForm`의 입력값은 state이고, `Button`이 받는 `loading`이나 `variant`는 props입니다. 상태는 그 값을 알아야 하는 컴포넌트들의 가장 가까운 공통 부모에 두었습니다. 필터 버튼(`ItemFilter`)과 목록이 둘 다 선택된 필터를 알아야 해서 `status`와 `keyword`를 부모인 `ItemListPage`에 두었고, 값은 props로 아래로 내려주고, 사용자가 바꾸면 `onStatusChange` 같은 함수를 호출해 위로 알립니다. 반대로 삭제 확인창이 열렸는지는 `ConfirmDelete` 안에서만 필요해서 그 안에 두었고, 삭제 중인지 여부는 요청과 화면 이동을 맡은 페이지에 두었습니다.

### 11-3. useEffect는 언제 실행되고, 데이터 요청과 어떤 관계인가

useEffect는 화면이 처음 그려진 직후와, 의존성 배열에 넣은 값이 바뀔 때 실행됩니다. 화면을 그리는 일이 아닌 작업, 예를 들어 데이터 요청을 맡기는 곳입니다. `useItems`는 화면이 처음 나타났을 때 목록을 요청하고, 다시 시도 버튼을 누르면 `reloadKey`가 바뀌어 다시 요청합니다. `useItemDetail`은 의존성에 `id`가 들어 있어서 주소의 번호가 바뀌면 새로 요청합니다. 요청 도중에 화면을 떠나거나 번호가 바뀌면 이전 요청의 결과가 뒤늦게 도착해 화면을 덮을 수 있습니다. 이를 막으려고 정리 함수에서 `ignore` 값을 true로 바꿔 오래된 결과를 무시했습니다. 개발 모드에서는 effect가 두 번 실행될 수 있는데, 이 정리 함수 덕분에 결과가 꼬이지 않습니다.

### 11-4. 로딩 / 성공 / 실패 / 빈 상태를 어떻게 표현했나

데이터를 가져오는 화면은 항상 로딩, 에러, 성공(데이터 있음 또는 0건) 중 하나의 상태입니다. 훅이 `loading`, `error`, 데이터를 state로 들고 있고, 요청을 시작할 때 `loading`을 켜고 끝나면 끕니다. 실패하면 사용자에게는 "요청에 실패했습니다. 다시 시도하세요."라는 문구와 다시 시도 버튼을 보여주고, 실제 오류 내용은 개발자 도구 Console에만 남겼습니다. 이 네 가지 모양을 페이지마다 만들지 않고 `Loading`, `ErrorState`, `EmptyState` 세 컴포넌트를 `DataState`가 로딩, 에러, 빈 상태, 정상 순서로 검사해 하나로 처리합니다. 이 순서 덕분에 로딩이 끝나기 전에 빈 상태가 잠깐 보이는 일이 없습니다. 상세 화면에서 존재하지 않는 번호는 에러가 아니라 빈 상태로 처리했고, 등록·수정·삭제 요청이 실패하면 해당 화면 안에 실패 알림을 표시합니다.

### 11-5. 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링이 어떻게 연결되나

목록에서 카드를 클릭해 상세를 보는 기능으로 설명하면 이렇습니다. 카드를 클릭하는 이벤트가 발생하면 주소가 `/items/3`으로 바뀌고(라우팅), `App.jsx`의 라우트 설정에 따라 `ItemDetailPage`가 `Layout`의 `Outlet` 자리에 그려집니다(컴포넌트). 페이지는 `useParams`로 주소의 `3`을 읽어 `useItemDetail`에 넘기고, 훅은 `loading`을 켠 채 Supabase에 요청한 뒤 결과를 state에 저장합니다(상태). state가 바뀌면 React가 페이지를 다시 그리고, `DataState`가 로딩 화면 대신 `ItemDetail`을 보여줍니다(렌더링). 등록, 수정, 삭제도 같은 구조입니다. 폼 제출이라는 이벤트가 `submitting` state를 바꾸고, 성공하면 `navigate`로 다른 주소로 이동하면서 알림 문구를 함께 전달해, 이동한 화면에 성공 알림이 한 번만 표시됩니다.

## 12. 배포

- Vercel에 GitHub 저장소를 연결해 배포했습니다.
- Vercel 대시보드의 **Environment Variables**에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`를 등록했습니다.
- SPA에서 주소로 직접 접속하거나 새로고침해도 동작하도록 `vercel.json`에 rewrite 규칙을 추가했습니다.
- 배포 환경에서 목록·상세 조회, 등록·수정·삭제가 모두 동작하는 것을 확인했습니다.

## 13. 보안 및 한계

- `.env`는 `.gitignore`에 포함하여 저장소에 올리지 않았습니다. 저장소에는 견본 파일(`.env.example`)만 있습니다.
- 브라우저에서 사용하는 **공개용 키**만 사용하며, 비밀 키(`service_role` 등)는 사용하지 않았습니다.
- 학습용으로 **로그인 없이 누구나 읽기·쓰기가 가능한 RLS 규칙**을 사용했습니다. 실제 서비스라면 로그인(Supabase Auth)과 사용자별 규칙으로 좁혀야 합니다.
- 보너스 과제 중 **성능 최적화**로 `useMemo`를 적용했습니다. 목록 페이지에서 걸러진 목록(`filteredItems`)은 `items`·`status`·`keyword`가 바뀔 때만, 상태별 개수(`counts`)는 `items`가 바뀔 때만 다시 계산합니다. 현재 데이터 규모에서는 체감 차이가 거의 없으며, 의존성에 따른 재계산 시점을 이해하고 적용해 보는 데 목적을 두었습니다. 전역 상태와 인증은 적용하지 않았습니다.