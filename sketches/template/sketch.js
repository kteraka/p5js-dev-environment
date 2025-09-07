/*
【作品メモ】
テーマ: （ここに作品のテーマを書く）
やりたいこと: （表現したいアイデアやコンセプト）
参考: （参考にした作品やアイデアがあれば）
メモ: （開発中の気づきやアイデア）

TODO:
- [ ] 基本形状の描画
- [ ] 色彩設計
- [ ] アニメーション追加
- [ ] インタラクション実装
*/

function setup() {
    // キャンバスを作成してコンテナに追加
    let canvas = createCanvas(800, 600);
    canvas.parent('sketch-container');
    
    background(240);
}

function draw() {
    // メイン描画ループ
    background(240);
    
    // 例：シンプルな円
    fill(150, 200, 255);
    noStroke();
    ellipse(width/2, height/2, 100, 100);
    
    // 開発情報表示
    fill(0);
    textSize(16);
    text('新しい作品をここから始めよう！', 10, 20);
    text('上部のコメントにメモを残そう', 10, 40);
    
    // フレーム情報
    textSize(12);
    fill(100);
    text(`FPS: ${floor(frameRate())}`, 10, height - 20);
}