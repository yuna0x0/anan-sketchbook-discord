# 나츠메 안안의 스케치북: 『마법소녀의 마녀재판』 Discord 봇

**Natsume Anan Sketchbook** (Manosaba Discord Bot)

[English](README.md) | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | 한국어

[『마법소녀의 마녀재판』(Manosaba)](https://store.steampowered.com/app/3101040/Magical_Girl_Witch_Trials/)의 스케치북 이미지와 게임 스타일의 대화 이미지를 생성하는 Discord 봇이에요.

> 이 문서는 영어판 [README.md](README.md)의 번역이에요. 내용이 다를 경우 영어판을 따릅니다. 게임은 아직 한국어로 정식 출시되지 않았기 때문에, 캐릭터 이름은 팬들 사이에서 쓰이는 표기를 사용해요.

## 사용 방법

### `/sketchbook`

안안이 텍스트나 이미지, 또는 둘 다를 적은 스케치북을 들어 보여요. `expression`으로 12가지 표정 중 하나를 고를 수 있어요. 유니코드 이모지와 서버의 사용자 지정 이모지도 그려져요.

```
/sketchbook text:이 몸의 스케치북에 멋대로 쓰지 마라 expression:화남
```

| 텍스트 | 사용자 지정 이모지 |
| :---: | :---: |
| ![「이 몸의 스케치북에 멋대로 쓰지 마라」라고 적힌 스케치북을 든 안안](docs/images/ko/sketchbook.webp) | ![하트를 안은 고양이 사용자 지정 이모지가 그려진 스케치북을 들고 웃는 안안](docs/images/sketchbook-emoji.webp) |

### `/dialogue`

게임, 캐릭터, 표정을 고르고 대사를 입력해요. `background`로 배경을, `language`로 캐릭터 이름의 언어를 지정할 수 있어요(기본값은 Discord 언어 설정).

```
/dialogue game:마법소녀의 마녀재판 character:사쿠라바 에마 expression:기쁨 text:있잖아, 히로! 이 봇으로 모두의 대사를 만들 수 있대! background:감방 복도
```

| 기능 | 예시 |
| --- | --- |
| 캐릭터, 표정, 배경 | ![감방 복도에서 웃고 있는 에마: 「있잖아, 히로! 이 봇으로 모두의 대사를 만들 수 있대!」](docs/images/ko/dialogue-ema.webp)<br>![감방 복도에서 언짢은 히로: 「시시하군. 멋대로 내 대사를 만들지 마.」](docs/images/ko/dialogue-hiro.webp) |
| `[ ]`나 `【】`로 감싼 텍스트를 캐릭터의 테마 색으로 강조 | ![응접실의 셰리. 「중요한 단어」가 파란색으로 강조되어 있다](docs/images/ko/highlight.webp) |
| 이모지를 텍스트 안에 그대로 그림 | ![감방에서 콧노래를 부르는 노아. 이모지가 텍스트 안에 그려져 있다](docs/images/ko/emoji.webp) |
| 일본어와 중국어 텍스트, 그리고 일본어, 중국어 번체, 중국어 간체 캐릭터 이름 | ![일본어로 된 에마의 대사와 이름](docs/images/ja/dialogue-ema.webp)<br>![중국어 번체로 된 에마의 대사와 이름](docs/images/zh-TW/dialogue-ema.webp)<br>![중국어 간체로 된 에마의 대사와 이름](docs/images/zh-CN/dialogue-ema.webp) |

### 생성한 이미지 편집

생성된 모든 이미지에는 버튼 3개가 붙어요. 조정과 효과는 명령어를 실행한 사람이 마지막으로 편집한 뒤 24시간 동안, 또는 봇이 다시 시작되기 전까지 쓸 수 있어요.

- **✏️ 조정**: 텍스트, 표정, 글꼴, 글꼴 크기
- **✨ 효과**: 이미지 필터(종이 질감, 하프톤, 디더링, 히트맵), 배경, 그리고 밝기, 색조, 회전 등을 바꾸는 미세 조정 필드. 미세 조정 필드에 `help`를 입력하면 모든 옵션을 볼 수 있어요.
- **🗑️ 삭제**: 이미지를 삭제해요. 메시지 관리 권한이 있는 멤버도 쓸 수 있어요.

![Discord에 올라온 대화 이미지와 그 아래의 조정, 효과, 삭제 버튼](docs/images/discord-message.webp)

| 변경 | 결과 |
| --- | --- |
| ✏️ 조정, 글꼴: 마녀 문자 (룬) | ![마녀 문자로 「DO NOT DISTURB」라고 적힌 스케치북을 든 안안](docs/images/ko/madoka-runes.webp) |
| ✨ 효과, 필터: 하프톤 | ![담장 앞의 셰리: 「이얍! ……이상하네요, 이 담장은 꿈쩍도 안 해요!」](docs/images/ko/filter-none.webp)<br>![같은 이미지에 하프톤 필터를 적용한 모습](docs/images/ko/filter-halftone-dots.webp) |

### 기타 옵션

- `dm`: 이미지를 DM으로 보내기
- `silent:True`로 설정하면 푸시 알림과 데스크톱 알림 없이 이미지를 보내요. 채널과 DM에서 모두 쓸 수 있고 기본적으로 꺼져 있어요.
- `spoiler`: 이미지를 스포일러로 표시
- `format`: WebP(기본값), PNG, JPEG. WebP 지원이 불완전한 플랫폼에서는 PNG가 알맞아요(예를 들어 Telegram은 WebP 이미지를 스티커로 표시해요).
- `custom_background`(`/dialogue`): 직접 고른 배경 업로드

`/about`은 버전, 라이선스, 소스 코드 링크를, `/donate`는 후원 링크를 보여 줘요. `/settings`로 서버 관리자가 봇 설정을 관리할 수 있어요.

## 직접 호스팅

### 필요 환경

- Node.js 22.13.0+
- pnpm 12

### 설치

```bash
git clone https://github.com/yuna0x0/anan-sketchbook-discord.git
cd anan-sketchbook-discord
pnpm install
cp .env.example .env
```

`.env`에 Discord 인증 정보를 입력해요:

```
DISCORD_TOKEN=your_discord_bot_token
APPLICATION_ID=your_application_id
```

이미지 업로드 제한(기본값 8 MB, 1600만 픽셀)이나 `SOURCE_CODE_URL` 같은 선택 설정은 `.env.example`에 정리되어 있어요.

### 실행

처음 설정할 때와 명령어나 옵션이 바뀔 때마다 Discord에 명령어를 등록해요.

```bash
pnpm register
```

봇을 시작해요:

```bash
# 개발
pnpm dev

# 프로덕션
pnpm build
pnpm start
```

### Docker

#### Docker Compose 사용

```bash
# 명령어 등록
docker compose run --rm register

# 빌드하고 봇 시작
docker compose up -d

# 로그 보기
docker compose logs -f

# 봇 중지
docker compose down
```

`/dialogue`에 게임을 추가하는 방법은 [docs/adding-a-game.md](docs/adding-a-game.md)(영어)를 참고하세요.

## 현지화

영어, 중국어 번체(zh-TW), 중국어 간체(zh-CN), 일본어(ja), 한국어(ko)를 지원해요.

## 라이선스

Copyright (C) 2026 yuna0x0

이 프로그램은 자유 소프트웨어예요. Free Software Foundation이 공표한 GNU Affero General Public License 버전 3 또는 (선택에 따라) 그 이후 버전의 조건에 따라 재배포하거나 수정할 수 있어요. 전문은 [LICENSE](LICENSE)를 참고하세요.

수정한 버전의 봇을 운영한다면, AGPL에 따라 봇을 사용하는 사람들에게 그 소스 코드를 제공해야 해요. `/about` 명령어는 소스 코드로 연결되므로, `.env`의 `SOURCE_CODE_URL`을 해당 버전의 저장소로 설정하세요.

캐릭터 디자인, 스프라이트, 게임 관련 에셋은 Re,AER LLC./Acacia(『마법소녀의 마녀재판』 / Manosaba)의 소유이며 AGPL의 적용 대상이 아니에요. `assets/fonts/`에 포함된 글꼴은 각자의 라이선스로 배포되는 제3자 저작물이며, 역시 AGPL의 적용 대상이 아니에요. 이 봇은 팬이 만든 프로젝트이며 Re,AER LLC./Acacia와 관련이 없고 승인을 받지 않았어요.

## 크레디트

- 스케치북 아이디어: [MarkCup-Official/Anan-s-Sketchbook-Chat-Box](https://github.com/MarkCup-Official/Anan-s-Sketchbook-Chat-Box)
- 대화 아이디어: [oplivilqo/manosaba_text_box](https://github.com/oplivilqo/manosaba_text_box)
- Madoka Runes와 Madoka Musical 글꼴은 [Puella Magi Wiki](https://wiki.puella-magi.net/Community:Fanworks#Runic_font)에 모여 있는 팬 제작 마녀 문자에서 가져왔어요. 이 룬 문자는 Magica Quartet/Aniplex의 소유인 『마법소녀 마도카☆마기카』에서 유래했어요.
- 이미지 필터(종이 질감, 하프톤, 디더링, 히트맵)는 [Paper](https://paper.design)의 [Paper Shaders](https://github.com/paper-design/shaders)(Apache License 2.0) 이미지 필터에서 착안했어요. 이 프로젝트의 CPU 구현은 GLSL 소스를 옮긴 것이 아니라, 고전적인 이미지 처리 알고리즘(ordered Bayer 디더링, 하프톤 스크리닝, 팔레트 매핑, 절차적 종이 질감)을 바탕으로 새로 작성한 것이에요.
