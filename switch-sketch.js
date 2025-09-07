#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const sketchesDir = './sketches';
const mainSketchFile = './sketch.js';

// 利用可能なスケッチを取得
function getAvailableSketches() {
    try {
        return fs.readdirSync(sketchesDir)
            .filter(dir => fs.statSync(path.join(sketchesDir, dir)).isDirectory())
            .filter(dir => fs.existsSync(path.join(sketchesDir, dir, 'sketch.js')));
    } catch (error) {
        return [];
    }
}

// メインスケッチファイルを更新
function switchToSketch(sketchName) {
    const newContent = `// 現在のスケッチを動的に読み込み
// 現在: ${sketchName}

const currentSketch = '${sketchName}';

// スケッチファイルを動的読み込み
const script = document.createElement('script');
script.src = \`sketches/\${currentSketch}/sketch.js\`;
document.head.appendChild(script);`;

    fs.writeFileSync(mainSketchFile, newContent);
    console.log(`✅ スケッチを "${sketchName}" に切り替えました`);
}

// コマンドライン引数を処理
const args = process.argv.slice(2);
const command = args[0];
const sketchName = args[1];

if (command === 'list' || !command) {
    const sketches = getAvailableSketches();
    console.log('📁 利用可能なスケッチ:');
    sketches.forEach(sketch => {
        console.log(`  - ${sketch}`);
    });
} else if (command === 'switch' && sketchName) {
    const sketches = getAvailableSketches();
    if (sketches.includes(sketchName)) {
        switchToSketch(sketchName);
    } else {
        console.log(`❌ スケッチ "${sketchName}" が見つかりません`);
        console.log('利用可能なスケッチ:', sketches.join(', '));
    }
} else if (command === 'new' && sketchName) {
    const newDir = path.join(sketchesDir, sketchName);
    const templateSketchFile = path.join(sketchesDir, 'template', 'sketch.js');
    const templateReadmeFile = path.join(sketchesDir, 'template', 'README.md');
    const newSketchFile = path.join(newDir, 'sketch.js');
    const newReadmeFile = path.join(newDir, 'README.md');
    
    if (!fs.existsSync(newDir)) {
        fs.mkdirSync(newDir, { recursive: true });
        fs.copyFileSync(templateSketchFile, newSketchFile);
        fs.copyFileSync(templateReadmeFile, newReadmeFile);
        console.log(`✅ 新しいスケッチ "${sketchName}" を作成しました`);
        console.log(`📝 README.mdでメモを残そう: sketches/${sketchName}/README.md`);
        switchToSketch(sketchName);
    } else {
        console.log(`❌ スケッチ "${sketchName}" は既に存在します`);
    }
} else {
    console.log('使い方:');
    console.log('  node switch-sketch.js list          - スケッチ一覧表示');
    console.log('  node switch-sketch.js switch <名前> - スケッチ切り替え');
    console.log('  node switch-sketch.js new <名前>    - 新しいスケッチ作成');
}