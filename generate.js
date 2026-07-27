export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { mbti, mood } = req.body;

  if (!mbti || !mood) {
    return res.status(400).json({ error: 'MBTI와 기분을 모두 입력해주세요.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY 환경변수가 설정되지 않았습니다.' });
  }

  try {
    const prompt = `사용자의 MBTI: ${mbti}\n사용자의 현재 기분/상황: ${mood}\n\n위 사람의 MBTI 성향과 현재 기분에 꼭 맞는 음식 메뉴 2~3가지를 추천해줘. 추천 이유도 친근하고 다정하게 밝은 톤으로 짧게 설명해줘.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Gemini API 응답 오류가 발생했습니다.');
    }

    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text || '추천 결과를 생성할 수 없습니다.';

    return res.status(200).json({ result: resultText });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
