# Korean localization

- Style: 해요체 for messages; noun phrases for labels, buttons, and slash command or option descriptions. Discord's Korean UI terms (서버, 채널, 메시지, 역할, 권한, 메시지 관리, 스포일러, DM, 명령어).
- Bot terms: 스케치북, 대화, 조정, 효과, 삭제, 표정, 배경, 캐릭터, 글꼴, 필터, 미세 조정, 무작위, 기본값.
- Character names are fan names (namu.wiki) because the game has no official Korean release; see `research/manosaba-localization.md`. Two differ from standard romanization: 죠가사키 (standard would be 조가사키) and 시토 (시도). Revisit when an official Korean release publishes names.
- Name layouts (`src/config/games/manosaba/characters.ts`): first syllable 186 px in the theme color at (759, 73); rest of the surname 92 px at y 175; a 20 px gap; first given-name syllable 147 px at y 117; rest 92 px at y 175. x positions come from Noto Serif KR SemiBold glyph widths. The longest names end at x 1457.
- Settings dashboard counts are printed as `{n} {label}`, so Korean reads "3 개 역할" with a space; fixing that needs a code change to the template.
- Some labels chosen by translators without a reference: spirit room names (노움, 살라만더, 운디네), 사색 (Pondering), 의기양양 (Smug).
