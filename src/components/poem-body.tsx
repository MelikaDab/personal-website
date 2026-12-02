type PoemBodyProps = {
  text: string;
};

export function PoemBody({ text }: PoemBodyProps) {
  return <div className="poem-body">{text}</div>;
}