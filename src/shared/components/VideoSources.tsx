export function VideoSources({ mp4 }: { mp4: string }) {
  return (
    <>
      <source src={mp4.replace(/\.mp4$/, ".webm")} type='video/webm; codecs="vp9,opus"' />
      <source src={mp4} type="video/mp4" />
    </>
  );
}
