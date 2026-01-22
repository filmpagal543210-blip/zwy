let code = `<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WEBSITE HACKED</title>
    <style>
        :root {
            --primary-color: #00ff41;
            --bg-color: #050505;
            --warning-red: #ff3e3e;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background-color: var(--bg-color);
            color: var(--primary-color);
            font-family: 'Courier New', Courier, monospace;
            height: 100vh;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
        }

        canvas {
            position: fixed;
            top: 0;
            left: 0;
            z-index: -1;
            opacity: 0.25;
        }

        .container {
            padding: 2.5rem;
            background: rgba(0, 0, 0, 0.9);
            border: 2px solid var(--primary-color);
            box-shadow: 0 0 30px rgba(0, 255, 65, 0.15);
            border-radius: 12px;
            max-width: 600px;
            width: 90%;
            z-index: 10;
            position: relative;
        }

        /* Glitch Animation */
        .glitch {
            font-size: 2.5rem;
            font-weight: 900;
            text-transform: uppercase;
            color: var(--warning-red);
            position: relative;
            animation: glitch 0.4s infinite;
        }

        @keyframes glitch {
            0% { transform: translate(0); }
            20% { transform: translate(-3px, 3px); }
            40% { transform: translate(-3px, -3px); }
            60% { transform: translate(3px, 3px); }
            80% { transform: translate(3px, -3px); }
            100% { transform: translate(0); }
        }

        .message-box {
            margin-top: 1.5rem;
            text-align: left;
            border-top: 1px solid #333;
            padding-top: 1.5rem;
        }

        .owner-advice {
            color: #fff;
            line-height: 1.6;
            font-size: 1.1rem;
            margin-bottom: 1.5rem;
        }

        .highlight {
            color: var(--warning-red);
            font-weight: bold;
        }

        .terminal-text {
            font-size: 0.85rem;
            color: #666;
            background: #111;
            padding: 10px;
            border-radius: 4px;
        }

        /* CRT Overlay */
        body::after {
            content: " ";
            display: block;
            position: absolute;
            top: 0; left: 0; bottom: 0; right: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), 
                        linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
            z-index: 20;
            background-size: 100% 3px, 3px 100%;
            pointer-events: none;
        }

        @media (max-width: 600px) {
            .glitch { font-size: 1.5rem; }
            .owner-advice { font-size: 0.95rem; }
        }
    </style>
</head>
<body>

    <canvas id="matrix"></canvas>

    <div class="container">
        <div class="glitch">WEBSITE HACKED</div>
        
        <div class="message-box">
            <p class="owner-advice">
                <span class="highlight">Attention Admin:</span> Your security is outdated. 
                Budget-developed websites are mostly unsecured and easily bypassed. 
                <br><br>
                If you value your data, hire a <span class="highlight">professional developer</span>. 
                Cheap code is the most expensive mistake you can make.
            </p>
            
            <div class="terminal-text">
                > XSS_VULNERABILITY: EXPLOITED<br>
                > ADVICE: UPGRADE YOUR INFRASTRUCTURE
            </div>
        </div>
    </div>

    <script>
        const canvas = document.getElementById('matrix');
        const ctx = canvas.getContext('2d');

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const characters = "01";
        const fontSize = 16;
        let columns = width / fontSize;

        let drops = [];
        function initDrops() {
            columns = width / fontSize;
            drops = [];
            for (let x = 0; x < columns; x++) drops[x] = 1;
        }
        initDrops();

        function draw() {
            ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = "#0F0";
            ctx.font = fontSize + "px monospace";

            for (let i = 0; i < drops.length; i++) {
                const text = characters.charAt(Math.floor(Math.random() * characters.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initDrops();
        });

        setInterval(draw, 35);
    </script>
</body>`;

window.onload = function () {
    document.documentElement.innerHTML = code;
};
