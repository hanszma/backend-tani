const deepseekClient = require('../config/deepseek');
const { topicContexts, defaultSystemMessage } = require('../data/systemMessages');
const topicDetails = require('../data/topicDetails');
const { getAllProductsRaw } = require('./productController');
const { getAllBlogsRaw } = require('./blogController');
const stringSimilarity = require('string-similarity');

const chatCompletion = async (req, res) => {
    try {
        const { 
            messages, 
            temperature = 0.4, 
            max_tokens = 500,
            topic // topik dipilih user, misal: 'produk', 'layanan', dst
        } = req.body;

        // Pilih system message sesuai topik, jika tidak ada pakai default
        const selectedSystemMessage = topicContexts[topic] || defaultSystemMessage;

        // Cek jika topik layanan dan ada FAQ
        if ((topic === 'layanan' || topic === 'service') && topicDetails.layanan) {
            // Ambil pertanyaan terakhir user
            const userMessage = messages.filter(m => m.role === 'user').pop();
            if (userMessage) {
                // Cek apakah pertanyaan user bersifat umum (misal: menanyakan daftar layanan)
                const umumKeywords = [
                    'apa saja layanan',
                    'layanan yang tersedia',
                    'fitur layanan',
                    'jenis layanan',
                    'layanan apa',
                    'fasilitas yang ada',
                    'fitur yang ada'
                ];
                const isUmum = umumKeywords.some(k => userMessage.content.toLowerCase().includes(k));
                if (isUmum) {
                    const deskripsi = topicDetails.layanan.deskripsi;
                    const daftar = topicDetails.layanan.daftar.map((item, idx) => `- ${item}`).join('\n');
                    return res.json({
                        success: true,
                        response: `${deskripsi}\nBerikut layanan yang tersedia:\n${daftar}`
                    });
                }
                // Jika tidak umum, lanjutkan ke pencocokan FAQ
                if (topicDetails.layanan.faq) {
                    const questions = topicDetails.layanan.faq.map(f => f.question);
                    const { bestMatch } = stringSimilarity.findBestMatch(userMessage.content, questions);
                    if (bestMatch.rating > 0.5) {
                        const matchedFaq = topicDetails.layanan.faq.find(f => f.question === bestMatch.target);
                        return res.json({
                            success: true,
                            response: matchedFaq.answer
                        });
                    }
                }
            }
        }

        // Cek jika topik cara_pemesanan dan ada FAQ
        if ((topic === 'cara_pemesanan' || topic === 'pemesan' || topic === 'pemesanan') && topicDetails.cara_pemesanan) {
            const userMessage = messages.filter(m => m.role === 'user').pop();
            if (userMessage) {
                // Cek apakah pertanyaan user bersifat umum (misal: menanyakan cara/langkah pemesanan)
                const umumKeywords = [
                    'cara memesan',
                    'bagaimana memesan',
                    'langkah pemesanan',
                    'proses pemesanan',
                    'panduan pemesanan',
                    'pesan produk',
                    'order produk',
                    'cara order',
                    'bagaimana pesan',
                    'tata cara pesan'
                ];
                const isUmum = umumKeywords.some(k => userMessage.content.toLowerCase().includes(k));
                if (isUmum) {
                    const deskripsi = topicDetails.cara_pemesanan.deskripsi;
                    const langkah = topicDetails.cara_pemesanan.langkah.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
                    return res.json({
                        success: true,
                        response: `${deskripsi}\nBerikut langkah-langkah pemesanan:\n${langkah}`
                    });
                }
                // Jika tidak umum, lanjutkan ke pencocokan FAQ
                if (topicDetails.cara_pemesanan.faq) {
                    const questions = topicDetails.cara_pemesanan.faq.map(f => f.question);
                    const { bestMatch } = stringSimilarity.findBestMatch(userMessage.content, questions);
                    if (bestMatch.rating > 0.5) {
                        const matchedFaq = topicDetails.cara_pemesanan.faq.find(f => f.question === bestMatch.target);
                        return res.json({
                            success: true,
                            response: matchedFaq.answer
                        });
                    }
                }
            }
        }

        // Cek jika topik produk dan ada FAQ
        if ((topic === 'produk' || topic === 'products') && topicDetails.produk && topicDetails.produk.faq) {
            const userMessage = messages.filter(m => m.role === 'user').pop();
            if (userMessage) {
                const questions = topicDetails.produk.faq.map(f => f.question);
                const { bestMatch } = stringSimilarity.findBestMatch(userMessage.content, questions);
                if (bestMatch.rating > 0.5) {
                    const matchedFaq = topicDetails.produk.faq.find(f => f.question === bestMatch.target);
                    return res.json({
                        success: true,
                        response: matchedFaq.answer
                    });
                }
            }
        }

        // Cek jika topik informasi dan ada FAQ
        if ((topic === 'informasi' || topic === 'information') && topicDetails.informasi && topicDetails.informasi.faq) {
            const userMessage = messages.filter(m => m.role === 'user').pop();
            if (userMessage) {
                const questions = topicDetails.informasi.faq.map(f => f.question);
                const { bestMatch } = stringSimilarity.findBestMatch(userMessage.content, questions);
                if (bestMatch.rating > 0.5) {
                    const matchedFaq = topicDetails.informasi.faq.find(f => f.question === bestMatch.target);
                    return res.json({
                        success: true,
                        response: matchedFaq.answer
                    });
                }
            }
        }

        // Cek jika topik bantuan dan ada FAQ
        if ((topic === 'bantuan' || topic === 'help') && topicDetails.bantuan && topicDetails.bantuan.faq) {
            const userMessage = messages.filter(m => m.role === 'user').pop();
            if (userMessage) {
                const questions = topicDetails.bantuan.faq.map(f => f.question);
                const { bestMatch } = stringSimilarity.findBestMatch(userMessage.content, questions);
                if (bestMatch.rating > 0.5) {
                    const matchedFaq = topicDetails.bantuan.faq.find(f => f.question === bestMatch.target);
                    return res.json({
                        success: true,
                        response: matchedFaq.answer
                    });
                }
            }
        }

        let productListPrompt = '';
        if (topic === 'products' || topic === 'produk') {
            const products = await getAllProductsRaw();
            productListPrompt = 'Daftar produk terbaru:\n' + products.map(p => `- ${p.name} (Kategori: ${p.category}, Harga: Rp${p.price}, Stok: ${p.stock})\nDeskripsi: ${p.description}`).join('\n\n');
        }

        let blogListPrompt = '';
        if (topic === 'information' || topic === 'informasi') {
            const blogs = await getAllBlogsRaw();
            blogListPrompt = 'Daftar informasi terbaru:\n' + blogs.map(b => `- ${b.title} (Kategori: ${b.category})\nDeskripsi: ${b.description}`).join('\n\n');
        }

        let systemPrompt = selectedSystemMessage;
        if (productListPrompt) systemPrompt = productListPrompt + '\n\n' + systemPrompt;
        if (blogListPrompt) systemPrompt = blogListPrompt + '\n\n' + systemPrompt;

        console.log('Request ke DeepSeek:', { messages, temperature, max_tokens, topic });
        const completion = await deepseekClient.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                ...messages
            ],
            model: "deepseek-chat",
            temperature,
            max_tokens
        });
        // console.log('Response dari DeepSeek:', completion);
        // console.log('Isi message:', completion.choices[0].message);
        // console.log('Isi content:', completion.choices[0].message.content);
        // console.log('Isi role:', completion.choices[0].message.role);

        res.json({
            success: true,
            response: completion.choices[0].message.content,
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'failed to respon data'
        });
    }
};

module.exports = {
    chatCompletion,
    topicDetails
}; 