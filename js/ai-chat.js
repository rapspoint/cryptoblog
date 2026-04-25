/* ============================================
   CRYPTOBLOG - AI CHATBOT (NO API REQUIRED)
   Self-thinking AI with embedded crypto knowledge
   ============================================ */

(function() {
    'use strict';

    const knowledgeBase = {
        greetings: ['halo', 'hi', 'hey', 'hello', 'hai', 'selamat', 'pagi', 'siang', 'sore', 'malam', 'apa kabar', 'gimana kabar'],
        farewells: ['dadah', 'bye', 'selamat tinggal', 'sampai jumpa', 'terima kasih', 'thanks', 'makasih', 'thank you', 'terimakasih'],

        bitcoin: {
            keywords: ['bitcoin', 'btc', 'satoshi', 'mining', 'halving', 'blockchain bitcoin'],
            facts: [
                'Bitcoin dibuat oleh Satoshi Nakamoto pada tahun 2008.',
                'Total supply Bitcoin terbatas hanya 21 juta BTC.',
                'Bitcoin Halving terjadi setiap ~4 tahun, mengurangi reward miner menjadi setengahnya.',
                'Bitcoin menggunakan konsensus Proof of Work (PoW).',
                'Transaksi Bitcoin pertama adalah pembelian pizza seharga 10,000 BTC pada 2010.',
                'Bitcoin dianggap sebagai digital gold karena sifatnya yang langka dan tahan inflasi.'
            ],
            analysis: [
                'Dari perspektif teknikal, Bitcoin sering mengikuti siklus 4 tahunan yang berkorelasi dengan halving.',
                'On-chain metrics seperti MVRV Ratio dan NUPL bisa menjadi indikator early warning untuk top/bottom market.',
                'Institusional adoption menjadi katalis bullish struktural jangka panjang.',
                'Hash rate yang meningkat menandakan keamanan jaringan yang semakin kuat.',
                'Fear & Greed Index di bawah 20 historically menandakan bottom market yang bagus untuk akumulasi.'
            ]
        },

        ethereum: {
            keywords: ['ethereum', 'eth', 'smart contract', 'defi', 'gas fee', 'eip', 'pos', 'staking'],
            facts: [
                'Ethereum diluncurkan oleh Vitalik Buterin pada tahun 2015.',
                'Ethereum beralih dari Proof of Work ke Proof of Stake melalui The Merge pada September 2022.',
                'EIP-1559 memperkenalkan mekanisme burn fee, membuat ETH menjadi aset deflationary.',
                'Validator Ethereum membutuhkan minimum 32 ETH untuk staking.',
                'Ethereum adalah platform smart contract terbesar dengan TVL tertinggi di DeFi.'
            ],
            analysis: [
                'EIP-1559 burn mechanism membuat ETH secara struktural deflationary saat network usage tinggi.',
                'Staking yield ETH ~3-5% APY menarik bagi investor institusional.',
                'Dencun upgrade secara drastis mengurangi biaya Layer 2, mendorong adopsi massal.',
                'ETH/BTC ratio sering menjadi indikator risk appetite di pasar crypto.'
            ]
        },

        trading: {
            keywords: ['trading', 'trade', 'buy', 'sell', 'entry', 'exit', 'stop loss', 'take profit', 'chart', 'candlestick', 'rsi', 'macd', 'support', 'resistance', 'fibonacci', 'trend'],
            facts: [
                'RSI mengukur kecepatan dan perubahan pergerakan harga.',
                'MACD menunjukkan hubungan antara dua moving average.',
                'Support adalah level harga di mana tekanan beli cukup kuat untuk menghentikan penurunan.',
                'Resistance adalah level harga di mana tekanan jual cukup kuat untuk menghentikan kenaikan.',
                'Fibonacci retracement menggunakan rasio 23.6%, 38.2%, 50%, 61.8%, dan 78.6%.'
            ],
            analysis: [
                'Gunakan risk-reward ratio minimum 1:2 untuk setiap trade.',
                'Jangan pernah risk lebih dari 1-2% dari total portfolio per trade.',
                'Volume confirmation sangat penting saat breakout. Breakout tanpa volume cenderung false.',
                'Divergence antara harga dan RSI/MACD sering menjadi sinyal reversal yang kuat.',
                'Always trade with the trend. The trend is your friend until it ends.',
                'Gunakan multiple timeframe analysis: daily untuk trend, 4H untuk setup, 1H untuk entry.',
                'Emosi adalah musuh terbesar trader. Buat trading plan dan patuhi dengan disiplin.'
            ]
        },

        defi: {
            keywords: ['defi', 'decentralized finance', 'yield', 'farming', 'liquidity', 'dex', 'amm', 'uniswap', 'aave', 'compound', 'staking', 'lending', 'borrowing'],
            facts: [
                'DeFi memungkinkan layanan keuangan tanpa perantara.',
                'TVL mengukur total aset yang dikunci dalam protokol DeFi.',
                'AMM menggunakan formula matematika untuk menentukan harga.',
                'Impermanent loss terjadi ketika harga aset dalam liquidity pool berubah drastis.',
                'Smart contract risk adalah risiko utama dalam DeFi.'
            ],
            analysis: [
                'Sebelum yield farming, hitung impermanent loss potential vs yield yang didapat.',
                'Diversifikasi across multiple protocols untuk mengurangi smart contract risk.',
                'Perhatikan tokenomics dari farm token - inflation rate yang tinggi bisa merusak yield.',
                'Gunakan protokol yang sudah diaudit oleh firm reputable seperti CertiK atau OpenZeppelin.',
                'DeFi blue chips umumnya lebih aman daripada protokol baru.'
            ]
        },

        security: {
            keywords: ['wallet', 'security', 'hack', 'scam', 'phishing', 'private key', 'seed phrase', 'hardware wallet', 'ledger', 'trezor', 'metamask', 'safe', 'protect'],
            facts: [
                'Private key dan seed phrase adalah kunci akses ke wallet Anda. JANGAN PERNAH membagikannya.',
                'Hardware wallet adalah cara paling aman menyimpan crypto jangka panjang.',
                'Phishing adalah metode paling umum untuk mencuri crypto.',
                'Multi-signature wallet membutuhkan beberapa persetujuan untuk transaksi.',
                'Cold storage berarti menyimpan crypto offline, terpisah dari internet.'
            ],
            analysis: [
                'Gunakan hardware wallet untuk menyimpan >$1000 worth of crypto.',
                'Selalu verifikasi kontrak address sebelum approve transaksi di DeFi.',
                'Gunakan burner wallet untuk interaksi dengan protokol baru atau airdrop hunting.',
                'Enable 2FA di semua exchange dan gunakan authenticator app, bukan SMS.',
                'Jangan pernah klik link crypto dari email atau DM yang tidak diminta.',
                'Backup seed phrase di lokasi fisik yang aman, jangan di cloud atau screenshot.'
            ]
        },

        altcoin: {
            keywords: ['altcoin', 'solana', 'sol', 'cardano', 'ada', 'polkadot', 'dot', 'avalanche', 'avax', 'chainlink', 'link', 'polygon', 'matic', 'arbitrum', 'arb', 'optimism', 'op', 'layer 2', 'l2'],
            facts: [
                'Altcoin adalah semua cryptocurrency selain Bitcoin.',
                'Solana menggunakan mekanisme Proof of History untuk throughput tinggi.',
                'Layer 2 solutions meningkatkan skalabilitas Ethereum dengan memproses transaksi off-chain.',
                'Chainlink menyediakan oracle services untuk smart contract.',
                'Arbitrum dan Optimism adalah leading optimistic rollup Layer 2.'
            ],
            analysis: [
                'Altcoin season biasanya terjadi setelah Bitcoin dominance menurun dan BTC stabil.',
                'Evaluasi fundamentals: team, tokenomics, use case, dan competitive advantage.',
                'Layer 2 tokens memiliki utility governance dan potential fee sharing.',
                'Diversifikasi across large-cap, mid-cap, dan small-cap altcoins untuk balance risk/reward.'
            ]
        },

        investment: {
            keywords: ['investasi', 'invest', 'portfolio', 'dca', 'dollar cost average', 'hold', 'hodl', 'long term', 'strategi', 'modal', 'profit', 'rugi', 'return', 'apy', 'apr'],
            facts: [
                'DCA adalah strategi membeli secara rutin dalam jumlah tetap.',
                'HODL adalah istilah crypto untuk hold jangka panjang, berasal dari typo hold.',
                'Diversifikasi membantu mengurangi risiko portfolio.',
                'Compound interest adalah kekuatan terbesar dalam investasi jangka panjang.'
            ],
            analysis: [
                'DCA menghilangkan tekanan untuk timing the market dan mengurangi dampak volatilitas.',
                'Portfolio allocation yang umum: 50% BTC, 30% ETH, 20% altcoins (sesuaikan dengan risk tolerance).',
                'Rebalancing portfolio secara berkala menjaga risk profile tetap sehat.',
                'Jangan investasi uang yang Anda butuhkan dalam 1-2 tahun ke depan. Crypto sangat volatile.',
                'Tetapkan target profit-taking. Greed bisa menghancurkan unrealized gains.',
                'Bear market adalah waktu terbaik untuk akumulasi. Bull market adalah waktu untuk profit-taking.'
            ]
        },

        general: {
            keywords: ['crypto', 'cryptocurrency', 'blockchain', 'web3', 'token', 'coin', 'market', 'bear', 'bull', 'crash', 'pump', 'dump', 'fomo', 'fud'],
            facts: [
                'Blockchain adalah distributed ledger yang immutable dan transparan.',
                'Web3 adalah visi internet terdesentralisasi yang dibangun di atas blockchain.',
                'FOMO dan FUD adalah emosi yang memengaruhi pasar.',
                'Bear market adalah periode harga menurun. Bull market adalah periode harga meningkat.',
                'Market cap = harga token x circulating supply.'
            ],
            analysis: [
                'Crypto market bergerak dalam siklus. Memahami siklus membantu membuat keputusan yang lebih baik.',
                'On-chain data lebih reliable daripada sentiment social media untuk analisis jangka panjang.',
                'Whale movements bisa menjadi leading indicator untuk pergerakan harga.',
                'Regulasi adalah double-edged sword: clarity bullish, crackdown bearish.',
                'Adoption curve crypto masih di awal. Think in decades, not days.'
            ]
        }
    };

    let conversationHistory = [];
    const MAX_HISTORY = 10;
    let userContext = { topics: [], sentiment: 'neutral', experience: 'unknown', lastTopic: null };

    const aiToggle = document.getElementById('aiToggle');
    const aiClose = document.getElementById('aiClose');
    const aiChat = document.getElementById('aiChat');
    const aiInput = document.getElementById('aiInput');
    const aiSend = document.getElementById('aiSend');
    const aiMessages = document.getElementById('aiMessages');
    const aiTyping = document.getElementById('aiTyping');

    if (!aiToggle) return;

    function toggleChat() {
        aiChat.classList.toggle('open');
        if (aiChat.classList.contains('open')) {
            setTimeout(() => aiInput.focus(), 300);
        }
    }

    function addMessage(text, isUser) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'ai-message ' + (isUser ? 'ai-user' : 'ai-bot');
        const bubble = document.createElement('div');
        bubble.className = 'ai-bubble';
        bubble.innerHTML = formatMessage(text);
        const time = document.createElement('span');
        time.className = 'ai-time';
        time.textContent = getTimeString();
        msgDiv.appendChild(bubble);
        msgDiv.appendChild(time);
        aiMessages.appendChild(msgDiv);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    function formatMessage(text) {
        return text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/`(.+?)`/g, '<code style="background:rgba(0,0,0,0.1);padding:2px 4px;border-radius:4px;font-size:12px;">$1</code>')
            .replace(/\n/g, '<br>');
    }

    function getTimeString() {
        const now = new Date();
        return now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    }

    function showTyping() {
        aiTyping.classList.add('active');
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    function hideTyping() {
        aiTyping.classList.remove('active');
    }

    function thinkAndRespond(userMessage) {
        const lowerMsg = userMessage.toLowerCase().trim();
        updateContext(lowerMsg);
        conversationHistory.push({ role: 'user', text: userMessage });
        if (conversationHistory.length > MAX_HISTORY) conversationHistory.shift();

        const response = generateResponse(lowerMsg);
        const thinkTime = Math.min(500 + (userMessage.length * 10), 2000);

        showTyping();
        setTimeout(() => {
            hideTyping();
            addMessage(response, false);
            conversationHistory.push({ role: 'bot', text: response });
        }, thinkTime);
    }

    function updateContext(message) {
        if (/pemula|baru|noob|newbie|awal|mulai|start/i.test(message)) {
            userContext.experience = 'beginner';
        } else if (/advanced|expert|pro|berpengalaman|trader|analisis/i.test(message)) {
            userContext.experience = 'advanced';
        }
        if (/takut|khawatir|rugi|panic|worried|scared|fear/i.test(message)) {
            userContext.sentiment = 'fearful';
        } else if (/optimis|yakin|bullish|excited|happy|senang/i.test(message)) {
            userContext.sentiment = 'optimistic';
        }
    }

    function generateResponse(message) {
        // Check greetings
        if (knowledgeBase.greetings.some(g => message.includes(g))) {
            const greetings = [
                'Halo! Senang bertemu dengan Anda. Saya CryptoAI, asisten pintar untuk dunia crypto. Ada yang bisa saya bantu hari ini?',
                'Hai! Selamat datang. Saya siap membantu Anda dengan informasi seputar cryptocurrency, trading, dan investasi.',
                'Halo! Gimana kabarnya? Saya di sini untuk membantu Anda memahami dunia crypto lebih dalam.'
            ];
            return pickRandom(greetings);
        }

        // Check farewells
        if (knowledgeBase.farewells.some(f => message.includes(f))) {
            const farewells = [
                'Sama-sama! Jangan ragu untuk kembali bertanya kapan saja. Semoga harimu menyenangkan!',
                'Terima kasih sudah ngobrol! Stay safe dan happy trading!',
                'Sampai jumpa! Ingat, DYOR dan jangan FOMO. See you!'
            ];
            return pickRandom(farewells);
        }

        // Check who are you
        if (/siapa kamu|who are you|kamu siapa|apa itu cryptoai/i.test(message)) {
            return 'Saya **CryptoAI**, asisten pintar yang dibangun dengan pengetahuan mendalam tentang cryptocurrency, blockchain, trading, dan investasi. Saya bisa berpikir mandiri tanpa memerlukan API eksternal, dan saya belajar dari percakapan kita untuk memberikan jawaban yang lebih relevan. Saya di sini untuk membantu Anda memahami crypto dengan cara yang sederhana dan praktis!';
        }

        // Check how do you work
        if (/cara kerja|bagaimana cara|how do you work|how do you think/i.test(message)) {
            return 'Saya bekerja menggunakan **rule-based intelligence** yang dikombinasikan dengan **context awareness**. Berikut cara kerja saya:\n\n1. **Pattern Matching** - Saya menganalisis kata kunci dalam pesan Anda\n2. **Context Memory** - Saya ingat topik dan tingkat pengalaman Anda dari percakapan sebelumnya\n3. **Knowledge Base** - Saya memiliki database fakta dan analisis crypto yang terus saya gunakan\n4. **Adaptive Response** - Saya menyesuaikan jawaban berdasarkan pengalaman Anda (pemula vs advanced)\n5. **Sentiment Analysis** - Saya mendeteksi emosi Anda dan memberikan respons yang sesuai';
        }

        // Determine topic
        let matchedTopic = null;
        let bestMatch = 0;

        for (const [topic, data] of Object.entries(knowledgeBase)) {
            if (topic === 'greetings' || topic === 'farewells') continue;
            let matchCount = 0;
            for (const keyword of data.keywords) {
                if (message.includes(keyword)) matchCount++;
            }
            if (matchCount > bestMatch) {
                bestMatch = matchCount;
                matchedTopic = topic;
            }
        }

        // If no specific topic matched, use general or follow-up
        if (!matchedTopic) {
            if (userContext.lastTopic && /itu|tersebut|yang tadi|lanjut|next|more/i.test(message)) {
                matchedTopic = userContext.lastTopic;
            } else {
                matchedTopic = 'general';
            }
        }

        userContext.lastTopic = matchedTopic;
        if (!userContext.topics.includes(matchedTopic)) {
            userContext.topics.push(matchedTopic);
        }

        const topicData = knowledgeBase[matchedTopic] || knowledgeBase.general;

        // Generate contextual response
        return buildContextualResponse(message, matchedTopic, topicData);
    }

    function buildContextualResponse(message, topic, data) {
        const isQuestion = /\?|apa|bagaimana|mengapa|kenapa|kapan|dimana|siapa|berapa|gimana|cara|tips|saran/i.test(message);
        const isBeginner = userContext.experience === 'beginner';
        const isFearful = userContext.sentiment === 'fearful';

        let response = '';

        // Add empathy for fearful users
        if (isFearful && isQuestion) {
            response += 'Saya mengerti perasaan Anda. Pasar crypto memang bisa menakutkan, tapi dengan pemahaman yang tepat, Anda bisa mengambil keputusan yang lebih baik.\n\n';
        }

        // Add beginner-friendly prefix
        if (isBeginner && !userContext.topics.includes(topic)) {
            response += 'Saya akan jelaskan dengan bahasa yang sederhana ya!\n\n';
        }

        // Topic-specific responses
        if (topic === 'bitcoin') {
            if (/harga|price|prediksi|forecast|naik|turun|target/i.test(message)) {
                response += pickRandom(data.analysis) + '\n\n';
                response += 'Secara historis, Bitcoin mengikuti siklus 4 tahunan. Setelah halving, biasanya ada fase akumulasi 6-12 bulan sebelum bull run. Saat ini kita berada di fase post-halving yang menarik.';
            } else if (/mining|miner|hash/i.test(message)) {
                response += 'Bitcoin mining adalah proses validasi transaksi dan penambahan block baru ke blockchain. Miner menggunakan komputer khusus (ASIC) untuk menyelesaikan puzzle matematika.\n\n';
                response += 'Setelah halving, miner dengan biaya listrik tinggi sering keluar dari pasar, sementara miner efisien bertahan. Ini sebenarnya **positif** untuk desentralisasi jaringan.';
            } else {
                response += pickRandom(data.facts) + '\n\n';
                response += pickRandom(data.analysis);
            }
        }
        else if (topic === 'ethereum') {
            if (/gas|fee|biaya|mahal|murah/i.test(message)) {
                response += 'Gas fee Ethereum fluktuatif berdasarkan network congestion. Tips mengurangi gas fee:\n\n';
                response += '1. Transaksi pada waktu low activity (weekend, early morning UTC)\n';
                response += '2. Gunakan Layer 2 (Arbitrum, Optimism, Base) untuk biaya 10-50x lebih murah\n';
                response += '3. Pantau gas price di ETH Gas Station sebelum transaksi\n';
                response += '4. Gunakan EIP-1559 dengan base fee yang wajar';
            } else if (/staking|stake|validator/i.test(message)) {
                response += 'Staking ETH memberikan yield ~3-5% APY dan membantu mengamankan jaringan Ethereum.\n\n';
                response += 'Opsi staking:\n- **Solo staking**: 32 ETH, full control, technical knowledge required\n- **Staking pools**: <32 ETH, liquid staking (Lido, Rocket Pool)\n- **Exchange staking**: Termudah tapi custodial risk (Coinbase, Binance)';
            } else {
                response += pickRandom(data.facts) + '\n\n';
                response += pickRandom(data.analysis);
            }
        }
        else if (topic === 'trading') {
            if (/strategi|strategy|cara|how to|tips/i.test(message)) {
                response += 'Berikut strategi trading yang efektif:\n\n';
                response += '**1. Trend Following**\nIkuti arah trend utama. Gunakan MA 50 dan 200 untuk identify trend.\n\n';
                response += '**2. Breakout Trading**\nEntry saat harga menembus resistance kuat dengan volume tinggi.\n\n';
                response += '**3. Support/Resistance Bounce**\nBeli di support, jual di resistance. Gunakan untuk market ranging.\n\n';
                response += '**4. DCA untuk Investor**\nBeli rutin tanpa peduli harga. Cocok untuk long-term.';
            } else if (/rsi|macd|indikator|indicator|analisis teknikal/i.test(message)) {
                response += pickRandom(data.facts) + '\n\n';
                response += '**Tips menggunakan indikator:**\n';
                response += '- Jangan gunakan indikator secara berdiri sendiri. Konfirmasikan dengan price action\n';
                response += '- RSI > 70 = overbought (hati-hati), RSI < 30 = oversold (perhatikan)\n';
                response += '- MACD crossover bullish = sinyal beli potensial\n';
                response += '- Selalu gunakan multiple confluence sebelum entry';
            } else {
                response += pickRandom(data.analysis);
            }
        }
        else if (topic === 'defi') {
            if (/yield|farm|apy|apr|passive|income/i.test(message)) {
                response += 'Yield farming bisa menguntungkan tapi berisiko. Berikut yang perlu diperhatikan:\n\n';
                response += '**Risiko:**\n';
                response += '- Impermanent loss (IL)\n';
                response += '- Smart contract bugs/hacks\n';
                response += '- Token inflation yang merusak yield\n';
                response += '- Rug pull dari tim anonim\n\n';
                response += '**Best Practices:**\n';
                response += '- Mulai dari protokol established (Aave, Compound, Curve)\n';
                response += '- Jangan chase yield yang terlalu tinggi (>100% APY biasanya unsustainable)\n';
                response += '- Diversifikasi across multiple chains dan protocols';
            } else {
                response += pickRandom(data.facts) + '\n\n';
                response += pickRandom(data.analysis);
            }
        }
        else if (topic === 'security') {
            response += '**Checklist Keamanan Crypto:**\n\n';
            response += '1. Gunakan hardware wallet untuk cold storage\n';
            response += '2. Simpan seed phrase di tempat aman (fireproof safe)\n';
            response += '3. Enable 2FA dengan authenticator app\n';
            response += '4. Gunakan email khusus untuk crypto accounts\n';
            response += '5. Verifikasi setiap kontrak address di Etherscan\n';
            response += '6. Jangan pernah share screen saat menampilkan seed phrase\n';
            response += '7. Gunakan VPN saat mengakses exchange\n\n';
            response += '**Red Flags:**\n';
            response += '- DM yang menawarkan bantuan "support"\n';
            response += '- Website dengan URL yang hampir mirip (phishing)\n';
            response += '- Project yang menjanjikan return fixed dan tinggi';
        }
        else if (topic === 'investment') {
            if (/dca|dollar cost|strategi|mulai|start/i.test(message)) {
                response += '**Panduan DCA untuk Pemula:**\n\n';
                response += '1. **Tentukan budget**: Sisihkan 5-10% dari income bulanan\n';
                response += '2. **Pilih aset**: Mulai dari BTC dan ETH (70%), sisanya altcoins (30%)\n';
                response += '3. **Jadwal**: Beli setiap minggu/bulan pada hari yang sama\n';
                response += '4. **Platform**: Gunakan exchange reputable dengan fee rendah\n';
                response += '5. **Cold storage**: Transfer ke hardware wallet setelah akumulasi signifikan\n\n';
                response += '**Contoh:** Budget $100/bulan\n';
                response += '- $50 BTC, $30 ETH, $20 altcoins\n';
                response += '- Setelah 1 tahun: $1,200 invested tanpa stress timing market';
            } else if (/portfolio|alloc|bagi|distribusi/i.test(message)) {
                response += '**Rekomendasi Portfolio Allocation:**\n\n';
                response += '**Konservatif (Low Risk):**\n';
                response += '- 60% Bitcoin\n';
                response += '- 30% Ethereum\n';
                response += '- 10% Stablecoin (opportunistic buying)\n\n';
                response += '**Moderat (Medium Risk):**\n';
                response += '- 40% Bitcoin\n';
                response += '- 30% Ethereum\n';
                response += '- 20% Large-cap altcoins (SOL, LINK, AVAX)\n';
                response += '- 10% Mid/small-cap atau DeFi tokens\n\n';
                response += '**Aggressive (High Risk):**\n';
                response += '- 30% Bitcoin\n';
                response += '- 25% Ethereum\n';
                response += '- 25% Altcoins\n';
                response += '- 15% DeFi/NFT/Gaming\n';
                response += '- 5% Meme coins (high speculation)';
            } else {
                response += pickRandom(data.analysis);
            }
        }
        else if (topic === 'altcoin') {
            if (/solana|sol/i.test(message)) {
                response += '**Solana (SOL) Analysis:**\n\n';
                response += '**Kelebihan:**\n';
                response += '- Throughput tinggi (~65,000 TPS theoretically)\n';
                response += '- Biaya transaksi sangat murah (~$0.00025)\n';
                response += '- Ekosistem DeFi dan NFT yang berkembang pesat\n';
                response += '- Backed by strong VC (a16z, Polychain)\n\n';
                response += '**Risiko:**\n';
                response += '- History network outage beberapa kali\n';
                response += '- Centralization concerns (validator requirements tinggi)\n';
                response += '- Competition dari Ethereum L2';
            } else if (/layer 2|l2|arbitrum|optimism|base/i.test(message)) {
                response += '**Layer 2 Solutions:**\n\n';
                response += 'Layer 2 memproses transaksi off-chain dan submit proof ke Ethereum mainnet. Ini mengurangi biaya 10-100x sambil mempertahankan security Ethereum.\n\n';
                response += '**Leading L2s:**\n';
                response += '- **Arbitrum**: Largest TVL, optimistic rollup\n';
                response += '- **Optimism**: Superchain vision, Bedrock upgrade\n';
                response += '- **Base**: By Coinbase, growing rapidly\n';
                response += '- **zkSync**: ZK-rollup, future of scaling\n\n';
                response += 'L2 tokens (ARB, OP) memiliki utility governance dan potential future fee sharing.';
            } else {
                response += pickRandom(data.facts) + '\n\n';
                response += pickRandom(data.analysis);
            }
        }
        else {
            // General / fallback
            if (/saran|rekomendasi|recommend|advice|should i/i.test(message)) {
                response += 'Saya tidak bisa memberikan saran keuangan spesifik, tapi berikut prinsip umum yang bisa Anda pertimbangkan:\n\n';
                response += '1. **Jangan investasi lebih dari yang Anda sanggup rugi**\n';
                response += '2. **DYOR (Do Your Own Research)** - Jangan ikut-ikutan tanpa paham\n';
                response += '3. **Diversifikasi** - Jangan all-in satu aset\n';
                response += '4. **Pikir jangka panjang** - Crypto adalah marathon, bukan sprint\n';
                response += '5. **Emosi adalah musuh** - Jangan FOMO buy atau panic sell';
            } else {
                response += pickRandom(data.facts) + '\n\n';
                response += pickRandom(data.analysis) + '\n\n';
                response += 'Ada topik spesifik yang ingin Anda pelajari lebih dalam? Saya bisa membahas Bitcoin, Ethereum, trading strategies, DeFi, security, atau portfolio management.';
            }
        }

        // Add contextual follow-up for beginners
        if (isBeginner && Math.random() > 0.5) {
            response += '\n\n💡 **Tip untuk pemula:** Jangan terburu-buru. Mulai dengan belajar dulu, baru investasi. Pengetahuan adalah aset paling berharga di crypto!';
        }

        return response;
    }

    function pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    // Event Listeners
    aiToggle.addEventListener('click', toggleChat);
    aiClose.addEventListener('click', toggleChat);

    aiSend.addEventListener('click', () => {
        const text = aiInput.value.trim();
        if (!text) return;
        addMessage(text, true);
        aiInput.value = '';
        thinkAndRespond(text);
    });

    aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = aiInput.value.trim();
            if (!text) return;
            addMessage(text, true);
            aiInput.value = '';
            thinkAndRespond(text);
        }
    });

    // Quick suggestions on first open
    const firstOpen = !sessionStorage.getItem('aiOpened');
    if (firstOpen) {
        aiToggle.addEventListener('click', function handler() {
            if (aiChat.classList.contains('open')) {
                sessionStorage.setItem('aiOpened', 'true');
                setTimeout(() => {
                    addMessage('Beberapa topik yang bisa Anda tanyakan:\n\n• **Bitcoin & Ethereum** - analisis dan prediksi\n• **Trading** - strategi dan indikator teknikal\n• **DeFi** - yield farming dan protokol\n• **Security** - cara aman menyimpan crypto\n• **Portfolio** - DCA dan allocation strategy\n• **Altcoins** - Solana, Layer 2, dan lainnya\n\nAtau tanyakan apa saja seputar crypto! 🚀', false);
                }, 2000);
                aiToggle.removeEventListener('click', handler);
            }
        });
    }

})();
