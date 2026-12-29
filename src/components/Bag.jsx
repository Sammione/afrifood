import { byId } from '../data.js';

export default function Bag({ id, alt = byId[id].name, ...rest }) {
  const { w, h } = byId[id];
  return <img src={`/images/${id}.webp`} width={w} height={h} alt={alt} {...rest} />;
}
