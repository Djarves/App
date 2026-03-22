// main.js
import { sum, subtract, multiply, division } from './math.js';

const aInputNode = document.querySelector('#a');
const bInputNode = document.querySelector('#b');
const resBtnNode = document.querySelector('#result-btn');
const outputNode = document.querySelector('#output');

resBtnNode.addEventListener('click', () => {
    const a = parseInt(aInputNode.value);
    const b = parseInt(bInputNode.value);

    outputNode.innerText = sum(a, b);  // например, показываем сумму
});
