const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const textInput = document.getElementById('text-input');
const downloadBtn = document.getElementById('download-btn');

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

ctx.fillStyle = '#fff';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.font = 'bold 1000px sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.lineWidth = 2;
ctx.strokeStyle = '#000000';

textInput.addEventListener('input', () => {
    const chars = Array.from(textInput.value);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    downloadBtn.disabled = chars.length === 0;
    if (chars.length === 0) return;

    ctx.fillStyle = '#000';
    const sliceWidth = canvas.width / chars.length;

    for (let i = 0; i < chars.length; i++) {
        const char = chars[i];
        ctx.save();
        ctx.beginPath();
        ctx.rect(i * sliceWidth, 0, sliceWidth, canvas.height);
        ctx.clip();
        ctx.fillText(char, centerX, centerY);
        ctx.restore();
        if (i < chars.length - 1) {
            ctx.beginPath();
            ctx.moveTo((i + 1) * sliceWidth, 0);
            ctx.lineTo((i + 1) * sliceWidth, canvas.height);
            ctx.stroke();
        }
    }
});

downloadBtn.addEventListener('click', () => {
    if (!textInput.value) return;
    const link = document.createElement('a');
    link.download = 'kanji.png';
    link.href = canvas.toDataURL();
    link.click();
});
