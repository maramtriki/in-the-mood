const Img = ({ p, src, alt, ...r }) => <img src={src || p.image} alt={alt ?? p?.nom ?? ''} loading="lazy" onError={e => { e.target.style.opacity = 0 }} {...r} />

export default Img
