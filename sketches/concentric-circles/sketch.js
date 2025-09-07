// 同心円上に丸が連なる、外周に行くほど不透明度が下がっていく

function setup() {
    // キャンバスを作成してコンテナに追加
    let canvas = createCanvas(800, 600);
    canvas.parent('sketch-container');
    
    background(20, 20, 30); // 暗い背景
}

function draw() {
    background(20, 20, 30, 30); // 軌跡を残すために少し透明な背景で上書き
    
    // 中心点
    let centerX = width / 2;
    let centerY = height / 2;
    
    // 同心円の数
    let numRings = 8;
    let maxRadius = min(width, height) / 2 - 50;
    
    // 各同心円を描画
    for (let ring = 1; ring <= numRings; ring++) {
        let radius = (ring / numRings) * maxRadius;
        
        // この円周上の丸の数（外側ほど多く）
        let numDots = ring * 6;
        
        // 不透明度（内側ほど高く）
        let opacity = map(ring, 1, numRings, 255, 50);
        
        // 色相を少しずつ変える
        let hue = (frameCount * 0.5 + ring * 20) % 360;
        
        // HSBカラーモードを使用
        colorMode(HSB, 360, 100, 100, 255);
        fill(hue, 70, 90, opacity);
        noStroke();
        
        // 円周上に丸を配置
        for (let i = 0; i < numDots; i++) {
            let angle = (i / numDots) * TWO_PI + frameCount * 0.01 * ring;
            let x = centerX + cos(angle) * radius;
            let y = centerY + sin(angle) * radius;
            
            // 丸のサイズ（内側ほど大きく）
            let dotSize = map(ring, 1, numRings, 25, 8);
            
            ellipse(x, y, dotSize, dotSize);
        }
    }
    
    // 作品情報表示
    colorMode(RGB, 255);
    fill(255, 150);
    textSize(12);
    text('同心円上に連なる丸 - 外周ほど薄く', 10, 20);
    text(`リング数: ${numRings}`, 10, 35);
}