(function () {
  var $ = function (id) { return document.getElementById(id); };
  var box = $('ai-finder'), task = $('ai-task'), topic = $('ai-topic'), prompt = $('ai-prompt'), status = $('ai-status');
  if (!box) return;
  function text(card, sel) { return card.querySelector(sel).textContent.trim(); }
  function show() {
    var card = $(task.value);
    $('ai-name').textContent = text(card, '.ai-tool');
    $('ai-why').textContent = text(card, '.ai-why');
    $('ai-free').textContent = text(card, '.ai-free');
    $('ai-open').href = card.querySelector('a').href;
    topic.placeholder = 'For example: ' + card.dataset.hint;
    prompt.value = text(card, '.ai-prompt').split('[TOPIC]').join(topic.value.trim() || '[TOPIC]');
    status.textContent = '';
  }
  function manual() { prompt.focus(); prompt.select(); status.textContent = 'Press Ctrl+C to copy the selected prompt.'; }
  task.addEventListener('change', show);
  topic.addEventListener('input', show);
  $('ai-copy').addEventListener('click', function () {
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(prompt.value).then(function () { status.textContent = 'Copied. Paste it into your AI chat, such as Claude or Gemini.'; }, manual);
  });
  function fromLink() {
    var id = location.hash.slice(1);
    if (Array.prototype.some.call(task.options, function (o) { return o.value === id; })) task.value = id;
    show();
  }
  window.addEventListener('hashchange', fromLink);
  fromLink();
  box.hidden = false;
})();
