const area = document.getElementById('myArea');

const button = document.getElementById('myButton');

button.addEventListener('click', function() {
    const newParagraph = document.createElement('p');
    newParagraph.textContent = 'JavaScriptから新しい文章を追加しました！';
    area.appendChild(newParagraph);
});