const express = require('express');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const port = process.env.PORT || 3000;

app.get('/download', (req, res) => {
    const url = req.query.url;
    const isAudio = req.query.isAudio === 'true';
    if (!url) return res.status(400).json({ error: 'URL is required' });

    console.log(`Bypass İsteği Alındı! URL: ${url} - Müzik mi: ${isAudio}`);

    const fileId = crypto.randomBytes(8).toString('hex');
    const ext = isAudio ? 'mp3' : 'mp4';
    const tempPath = path.join(__dirname, `${fileId}.${ext}`);

    // yt-dlp ile dünyanın en hızlı ve en güvenilir indirmesini yapıyoruz (BotGuard atlama)
    let cmd;
    if (isAudio) {
        cmd = `yt-dlp -x --audio-format mp3 -o "${tempPath}" "${url}"`;
    } else {
        cmd = `yt-dlp -f "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" -o "${tempPath}" "${url}"`;
    }

    exec(cmd, (error, stdout, stderr) => {
        if (error) {
            console.error(`yt-dlp Hatası: ${error.message}`);
            return res.status(500).json({ error: 'YouTube İndirme Başarısız' });
        }
        
        if (fs.existsSync(tempPath)) {
            // İndirme başarılı, dosyayı telefona anında gönder!
            res.download(tempPath, `Metehan_Akbulut.${ext}`, (err) => {
                // Gönderim bitince sunucudaki geçici dosyayı sil ki yer kaplamasın
                try { fs.unlinkSync(tempPath); } catch (e) {}
            });
        } else {
            res.status(500).json({ error: 'Dosya işlenemedi' });
        }
    });
});

app.get('/ping', (req, res) => res.send('Pong! Metehan Akbulut API Kusursuz Çalışıyor.'));

app.listen(port, () => console.log(`Metehan Akbulut Render Sunucusu ${port} portunda devrede!`));
