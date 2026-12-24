/** Monogram and name, matching lalmazan.com. */
export function Brand({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand ${small ? "small" : ""}`}>
      <i>L</i>
      Luis Almazán
    </span>
  );
}
