export default function Icon({ name, className = '', style, ...rest }) {
  return (
    <svg className={`icon ${className}`.trim()} style={style} {...rest}>
      <use href={`#${name}`} />
    </svg>
  );
}
