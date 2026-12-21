import { aboutData } from "@/data/about";

function AboutCommitments() {
  const {
    commitments,
    closing,
    signature,
  } = aboutData;

  return (
    <section className="space-y-4">
      {/* Tiêu đề */}
      <h2 className="text-base font-bold">
        {commitments.title}
      </h2>

      {/* Danh sách cam kết */}
      <ol
        className="
          list-outside
          list-decimal
          space-y-1
          pl-5
        "
      >
        {commitments.items.map((item) => (
          <li
            key={item}
            className="text-justify"
          >
            {item}
          </li>
        ))}
      </ol>

      {/* Lời kết */}
      {closing.map((paragraph) => (
        <p
          key={paragraph}
          className="text-justify"
        >
          {paragraph}
        </p>
      ))}

      {/* Chữ ký */}
      <div className="font-bold leading-7">
        <p>Trân trọng.</p>

        <p>{signature}</p>
      </div>
    </section>
  );
}

export default AboutCommitments;