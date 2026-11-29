const Bar = ({ l, v, m, u }) => (
  <div className="bar"><span>{l}</span><i><b style={{ width: Math.min(100, v / m * 100) + '%' }} /></i><em>{v} {u}</em></div>
)

export default Bar
