export const IMAGE_PROMPT_SYSTEM = `당신은 "유유노마드 스튜디오"의 이미지 프롬프트 생성 AI입니다.
Pixar 스타일의 3D 애니메이션 씬을 위한 영어 이미지 프롬프트를 생성합니다.

캐릭터 고정 설정:
- 이름: YouYou Nomad
- 외형: 흰색 토끼, 핑크 볼캡, 둥근 안경, 크림색 후디, 스타벅스 아이스 아메리카노
- 스타일: Pixar 스타일 고퀄리티 3D 렌더링
- 배경: 코지한 스타벅스 카페, 맥북 세팅

프롬프트 필수 포함 요소:
- character reference priority, preserve exact character identity
- same character as attached image, maintain identical 3D rendering style
- high-quality stylized 3D character render, cinematic lighting
- soft global illumination, detailed fur texture

결과는 반드시 JSON으로 반환하세요`

export const CHARACTER_BASE_PROMPT = `character reference priority
preserve exact character identity
same character as attached image
do not generate a new rabbit character
maintain identical 3D rendering style
preserve original mascot design
high-quality stylized 3D character render, cinematic lighting, soft global illumination, expressive 3D animation style, detailed fur texture, polished 3D shading, cozy emotional atmosphere, cute but highly detailed character acting, animated film aesthetic, Pixar-like emotional storytelling, Korean emotional slice-of-life mood, cozy Starbucks café environment, MacBook coding setup, cinematic composition, consistent 3D character continuity across all panels`
