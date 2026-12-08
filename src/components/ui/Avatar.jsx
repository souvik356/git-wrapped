/**
 * Shows the GitHub profile picture.
 * If there is no picture (like in demo mode), it shows the first letter instead.
 */
export default function Avatar({ url, name, size = 96 }) {
  const style = { width: size, height: size };

  if (!url) {
    return (
      <div className="avatar avatar-fallback" style={{ ...style, fontSize: size / 2.4 }}>
        {name.charAt(0).toUpperCase()}
      </div>
    );
  }

  // crossOrigin lets html-to-image include the picture in the downloaded card
  return <img className="avatar" style={style} src={url} alt={name} crossOrigin="anonymous" />;
}
