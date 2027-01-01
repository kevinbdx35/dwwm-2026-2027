// Shortcode {{< video-cours … >}} (_filtres/video-cours.lua): the YouTube player is loaded on click only.
// Before the click, the page holds a thumbnail hosted with the site: no request to YouTube or Google, no cookie.
// The link to the video becomes a real button; on click, the player (youtube-nocookie.com) takes its place and gets
// the focus. One video at a time: starting a video puts the previous one back to its thumbnail.
// Without this script, the thumbnail stays a plain link to the video on YouTube.
(() => {
  let playing = null;
  const setUp = (link) => {
    const id = link.dataset.video;
    const title = link.dataset.titre;
    if (!/^[\w-]{11}$/.test(id)) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.append(...link.childNodes);
    link.replaceWith(button);
    button.addEventListener('click', () => {
      if (playing) playing.frame.replaceWith(playing.button);
      const frame = document.createElement('iframe');
      frame.className = 'video-cours-lecteur';
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&cc_lang_pref=fr`;
      frame.title = `Lecteur YouTube : ${title}`;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      button.replaceWith(frame);
      playing = { frame, button };
      frame.focus();
    });
  };
  const start = () => document.querySelectorAll('a.video-cours-lecture').forEach(setUp);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
