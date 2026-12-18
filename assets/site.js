const preview = document.querySelector('dialog');
document.querySelectorAll('.figure,.avatar').forEach(button => {
  button.onclick = () => {
    const figure = button.querySelector('img');
    preview.querySelector('a').href = figure.src;
    preview.querySelector('img').src = figure.src;
    preview.querySelector('img').alt = figure.alt;
    preview.showModal();
  };
});
preview.querySelector('button').onclick = () => preview.close();
preview.onclick = event => { if (event.target === preview) preview.close(); };
const video = document.querySelector('video');
const play = document.querySelector('#play');
play.onclick = async () => {
  play.hidden = true;
  video.controls = true;
  video.src = 'https://cdn.aondata.work/WAM-Sim/video_materials/long_horizon_3.mp4';
  try { await video.play(); }
  catch {
    play.hidden = false;
    video.controls = false;
    play.textContent = 'Watch on the project page ↗';
    play.onclick = () => location.href = document.querySelector('figcaption a').href;
  }
};
