/** Section headline. Pass two lines to set the second in italic terracotta, like the hero. */
export function Heading({
  lines,
  as: Tag = "h2",
  tone = "ink",
  className = "",
}: {
  lines: string | readonly string[];
  as?: "h2" | "h3";
  tone?: "ink" | "light";
  className?: string;
}) {
  const [first, second] = typeof lines === "string" ? [lines] : lines;
  return (
    <Tag data-reveal className={`display text-[clamp(2.4rem,6vw,4.25rem)] ${tone === "light" ? "text-bone" : ""} ${className}`}>
      <span className="block">{first}</span>
      {second && <span className={`block italic ${tone === "light" ? "text-palm" : "text-clay"}`}>{second}</span>}
    </Tag>
  );
}

