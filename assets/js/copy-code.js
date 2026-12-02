(function () {
  // Minima 通常使用 Rouge 高亮，代码块被包裹在 .highlight 容器内
  // 同时兼容 <pre><code> 的通用结构
  var blocks = document.querySelectorAll('div.highlight, pre > code');

  blocks.forEach(function (block) {
    // 确定真正的代码容器和代码文本元素
    var container, codeEl;

    if (block.tagName === 'CODE') {
      // 情况：<pre><code> 结构，block 是 code 元素
      container = block.parentElement; // 外层的 <pre>
      codeEl = block;
    } else {
      // 情况：div.highlight 容器（Rouge 默认）
      container = block;
      codeEl = block.querySelector('pre > code') || block.querySelector('code');
    }

    if (!codeEl) return;

    // 防止重复插入（比如某些插件或液体循环导致多次执行）
    if (container.querySelector('.copy-code-button')) return;

    var btn = document.createElement('button');
    btn.className = 'copy-code-button';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Copy code to clipboard');
    btn.textContent = 'Copy';

    btn.addEventListener('click', function () {
      var text = codeEl.innerText;

      // 使用现代的 Clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () {
          showCopied(btn);
        }).catch(function () {
          // 如果异步复制失败，回退到 execCommand
          fallbackCopy(text, btn);
        });
      } else {
        // 兼容不支持 Clipboard API 或非 HTTPS 的环境
        fallbackCopy(text, btn);
      }
    });

    // 将按钮插入到代码块的容器内（定位到右上角）
    container.style.position = 'relative'; // 确保绝对定位以容器为参照
    container.appendChild(btn);
  });

  function showCopied(button) {
    var originalText = button.textContent;
    button.textContent = 'Copied!';
    button.classList.add('copied');
    setTimeout(function () {
      button.textContent = originalText;
      button.classList.remove('copied');
    }, 1500);
  }

  function fallbackCopy(text, button) {
    var textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showCopied(button);
    } catch (err) {
      console.error('copy failed:', err);
    }
    document.body.removeChild(textArea);
  }
})();
