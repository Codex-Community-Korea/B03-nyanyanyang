# Contributing Guide

이 문서는 Git Flow를 기준으로 브랜치를 나누고 변경 사항을 공유하는 방법을 정의합니다.

## 브랜치 전략

- `main`: 배포 가능한 안정 버전만 유지합니다.
- `feature/<작업명>`: 기능 개발 브랜치입니다. `main`에서 생성하고 작업이 끝나면 `main`으로 병합합니다.
- `release/<버전>`: 릴리스 준비와 최종 수정에 사용하는 브랜치입니다. `main`에서 생성하고, 완료 후 `main`에 병합합니다.
- `hotfix/<작업명>`: 운영 중인 `main`의 긴급 수정에 사용하는 브랜치입니다. `main`에서 생성하고, 완료 후 `main`과 `develop`에 각각 병합합니다.

브랜치는 가능한 한 짧게 유지하며, 다른 작업이 섞이지 않도록 하나의 목적만 담습니다.

## 브랜치 생성

```bash
git switch main
git pull origin main
git switch -c feature/<작업명>
```

브랜치 이름은 소문자와 하이픈(`-`)을 사용합니다. 작업 유형은 반드시 접두사로 표시합니다.

예시:

```text
feature/login-form
release/1.2.0
hotfix/payment-timeout
```

## 커밋 컨벤션

커밋 메시지는 다음 형식을 사용합니다.

```text
<type>(<scope>): <짧은 설명>
```

`scope`가 필요하지 않은 경우 생략할 수 있습니다. 설명은 명령형으로 작성하고, 문장 끝에 마침표를 붙이지 않습니다.

### 커밋 타입

- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 동작에 영향이 없는 포맷·스타일 변경
- `refactor`: 기능 변경 없는 코드 구조 개선
- `test`: 테스트 추가 또는 수정
- `chore`: 빌드·설정·의존성 등 기타 작업

예시:

```text
feat(auth): add social login button
fix(api): handle empty response body
docs: update local setup guide
```

하나의 커밋에는 하나의 논리적 변경만 담습니다. 커밋 전에 불필요한 디버그 코드, 비밀 값, 생성 파일이 포함되지 않았는지 확인합니다.

## 변경 사항 동기화

작업을 시작하거나 PR을 올리기 전에 대상 브랜치의 최신 변경 사항을 반영합니다.

```bash
git fetch origin
git rebase origin/main
```

충돌이 발생하면 변경 의도를 확인하며 해결하고, 해결 후 관련 테스트를 다시 실행합니다. 다른 사람의 브랜치에 강제 푸시하지 않으며, 개인 작업 브랜치에서만 필요한 경우 `--force-with-lease`를 사용합니다.

## Pull Request

- 기능 개발 PR의 base 브랜치는 `main`으로 지정합니다.
- 릴리스 PR은 `release/*`에서 `main`으로 올립니다.
- 긴급 수정 PR은 `hotfix/*`에서 `main`으로 올립니다.
- PR 제목은 커밋 컨벤션과 동일하게 `<type>(<scope>): <짧은 설명>` 형식을 사용합니다. `scope`가 없으면 `<type>: <짧은 설명>`으로 작성합니다.
- PR 제목의 `type`은 `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore` 중 하나를 사용합니다.
- PR 본문에는 변경 목적, 주요 변경 내용, 테스트 방법과 결과, 영향 범위 또는 주의 사항을 작성합니다.
- 관련 이슈나 작업 항목이 있으면 링크합니다.
- CI와 로컬 검증이 통과한 상태에서 PR을 생성합니다.

PR 본문은 `.github/PULL_REQUEST_TEMPLATE.md`의 항목을 사용합니다.

## 병합 원칙

- `main`에 직접 커밋하지 않습니다.
- 병합 전 대상 브랜치와 최신 상태를 확인합니다.
- 병합 후 사용이 끝난 작업 브랜치는 삭제합니다.
- 릴리스와 핫픽스의 변경 사항이 `main`에 반영되었는지 확인합니다.
