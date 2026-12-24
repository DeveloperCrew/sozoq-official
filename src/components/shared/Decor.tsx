/* Small layout decoration used by the header. */

/* rotated ruler labels (e.g. "50") in the header margin */
export function Ruler({ values }: { values: number[] }) {
  return (
    <div className="ruler ruler--header">
      {values.map((value) => (
        <div className="ruler__item" key={value}>
          <div className="ruler__rot">
            <p className="ruler__label ruler__label--solid">{value}</p>
            <span className="ruler__tick" />
          </div>
        </div>
      ))}
    </div>
  );
}
