// 問題：
// HTMLにあるIDが "btn" のボタンがクリックされたときに、
// IDが "label" の要素のテキスト内容を "こんにちは！" に変更するプログラムを書いてください。

// ヒント：
// 1. document.getElementById を使ってボタンとラベルの要素を取得します。
// 2. ボタン要素に addEventListener を使って 'click' イベントを設定します。
// 3. イベントの中でラベル要素の textContent または innerText を変更します。

// 1. 要素の取得
const button = document.getElementById('btn');
const label = document.getElementById('label');

// 2. クリックイベントの設定
button.addEventListener('click', function () {
    label.textContent = 'こんにちは！';
});

