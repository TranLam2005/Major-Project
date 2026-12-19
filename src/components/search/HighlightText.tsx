import { normalizeText } from "@/lib/normalizeText";

interface HighlightTextProps {
  text: string;
  keyword: string;
}

function HighlightText({
  text,
  keyword,
}: HighlightTextProps) {
  const normalizedText = normalizeText(text);

  const words = normalizeText(keyword)
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return <>{text}</>;
  }

  const highlighted = new Set<number>();

  words.forEach((word) => {
    let start = normalizedText.indexOf(word);

    while (start !== -1) {
      for (let i = start; i < start + word.length; i++) {
        highlighted.add(i);
      }

      start = normalizedText.indexOf(
        word,
        start + word.length
      );
    }
  });

  return (
    <>
      {text.split("").map((char, index) =>
        highlighted.has(index) ? (
          <strong
            key={index}
            className="font-bold text-brand"
          >
            {char}
          </strong>
        ) : (
          char
        )
      )}
    </>
  );
}

export default HighlightText;