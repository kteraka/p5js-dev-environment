// 現在のスケッチを動的に読み込み
// 現在: concentric-circles

const currentSketch = 'concentric-circles';

// スケッチファイルを動的読み込み
const script = document.createElement('script');
script.src = `sketches/${currentSketch}/sketch.js`;
document.head.appendChild(script);