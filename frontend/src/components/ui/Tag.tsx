interface TagProps {
  label: string;
}

export function Tag({ label }: TagProps) {
  return <span className="ui-tag">{label}</span>;
}
