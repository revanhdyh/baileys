# <div align='center'>REVAN IS BACK</div>

<p align="center">

  <img src="https://files.catbox.moe/mlv2cc.png" width="180" alt="Revanhdyh - Baileys"/>

</p>

<div align='center'>

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub](https://img.shields.io/badge/source-GitHub-black.svg)](https://github.com/revanhdyh/baileys)
[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](package.json)

**Pustaka WebSocket untuk berinteraksi dengan WhatsApp Web.**

Dikembangkan dan dikelola menggunakan identitas **Revanhdyh**.

Proyek ini merupakan pengembangan berbasis [Baileys](https://github.com/WhiskeySockets/Baileys) yang awalnya dikembangkan oleh WhiskeySockets.

</div>

------------------------------------------------------------------------

## ⚠️ Pemberitahuan Penting

**DILARANG MELAKUKAN FORK TANPA IZIN PEMILIK PROYEK.**

Kami menghargai setiap bentuk penggunaan dan kontribusi terhadap proyek
ini. Namun, kami meminta agar pengguna tidak menyalin, mendistribusikan
ulang, atau membuat fork dengan mengatasnamakan pengembangan pribadi
tanpa izin dan tanpa mencantumkan sumber asli.

Ketentuan lisensi MIT tetap berlaku dan harus dihormati.

------------------------------------------------------------------------

# Kredit dan Penghargaan

Proyek ini tidak akan berkembang tanpa dukungan, kontribusi, dan bantuan
dari berbagai pihak.

Kami menyampaikan penghargaan dan rasa terima kasih kepada:

### Pengembang Utama

-   **Revanhdyh** --- Pengembang dan pemelihara utama proyek ini.

### Kontributor

-   **PouCode** --- Kontributor yang turut membantu pengembangan proyek.

### Dukungan dan Apresiasi

-   **Orang Tua** --- Terima kasih atas doa, dukungan, dan segala
    pengorbanan yang telah diberikan.
-   **Allah SWT** --- Segala puji dan syukur atas rahmat, kesempatan,
    serta kemudahan yang diberikan.
-   **Friends** --- Terima kasih kepada seluruh teman yang telah
    memberikan dukungan dan semangat.
-   **All Supporters** --- Terima kasih kepada seluruh pihak yang telah
    mendukung perjalanan dan perkembangan Revanhdyh.

**Setiap dukungan memiliki arti dan kontribusi tersendiri bagi
perkembangan proyek ini.**

------------------------------------------------------------------------

## 🔄 Ganti Baileys Anda

Untuk menggunakan Baileys versi Revanhdyh, silakan ganti konfigurasi
`dependencies` pada `package.json` Anda dengan konfigurasi berikut:

``` json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:revanhdyh/baileys",
    "jimp": "^1.6.1"
  }
}
```

Setelah mengganti konfigurasi, jalankan perintah berikut:

``` bash
npm install
```

Dengan demikian, proyek Anda akan menggunakan Baileys dari repositori
GitHub Revanhdyh.

------------------------------------------------------------------------

## Instalasi

Proyek ini memerlukan **Node.js versi 20 atau lebih baru**.

Paket menggunakan sistem ESM (ECMAScript Modules). Silakan membaca
bagian [Import](#import) untuk informasi lebih lanjut.

------------------------------------------------------------------------

# Mengirim Pesan

## Menggunakan noSelfSync

`noSelfSync` merupakan opsi pada `relayMessage` yang mengatur apakah
pesan akan disinkronkan ke perangkat lain milik akun pengirim.

Opsi ini berlaku untuk percakapan pribadi dan tidak memengaruhi
pengiriman pesan kepada penerima.

-   `noSelfSync: true` --- pesan dikirim kepada penerima tanpa
    disinkronkan ke perangkat lain milik pengirim.
-   `noSelfSync: false` --- pesan dikirim dan disinkronkan secara
    normal.

### Tidak melakukan sinkronisasi

``` javascript
await sock.relayMessage(m.chat, {
  conversation: "Halo mbruy"
}, {
  noSelfSync: true
});
```

### Melakukan sinkronisasi

``` javascript
await sock.relayMessage(m.chat, {
  conversation: "Halo mbruy"
}, {
  noSelfSync: false
});
```

### Menggunakan sendMessage

``` javascript
await sock.sendMessage(m.chat, {
  text: "Halo mbruy"
}, {
  noSelfSync: true
});
```

## Mengirim orderMessage

``` javascript
const fs = require('fs');
const thumbnail = fs.readFileSync('./modal.jpg');

await sock.sendMessage(m.chat, {
  thumbnail,
  message: "Ringkasan pesanan",
  orderTitle: "Toko Saya",
  totalAmount1000: 72502,
  totalCurrencyCode: "IDR"
}, { quoted: m });
```

## Mengirim pollResultSnapshotMessage

``` javascript
await sock.sendMessage(m.chat, {
  pollResultMessage: {
    name: "Polling Saya",
    options: [
      { optionName: "Pilihan 1" },
      { optionName: "Pilihan 2" }
    ],
    newsletter: {
      newsletterName: "Яevanhdyh Fake Channel",
      newsletterJid: "120345678962114@newsletter"
    }
  }
});
```

## Mengirim productMessage

``` javascript
await sock.relayMessage(m.chat, {
  productMessage: {
    title: "Product.pdf",
    description: "Deskripsi produk",
    thumbnail: { url: "./modal.jpg" },
    productId: "EXAMPLE_TOKEN",
    retailerId: "EXAMPLE_RETAILER_ID",
    url: "https://example.com",
    body: "Isi pesan",
    footer: "Informasi tambahan",
    buttons: [
      {
        name: "cta_url",
        buttonParamsJson: JSON.stringify({
          display_text: "Kunjungi",
          url: "https://example.com"
        })
      }
    ],
    priceAmount1000: 72502,
    currencyCode: "IDR"
  }
});
```

## Mengirim interactiveMessage

``` javascript
await sock.sendMessage(m.chat, {
  image: { url: "./modal.jpg" },
  text: "Isi pesan",
  title: "Judul",
  footer: "Informasi tambahan",
  interactiveButtons: [
    {
      name: "single_select",
      buttonParamsJson: JSON.stringify({
        title: "\0"
      })
    }
  ],
  messageParams: JSON.stringify({
    bottom_sheet: {
      // Konfigurasi tambahan
    }
  })
});
```

## Mengirim Label Anggota

``` javascript
await sock.sendMessage(m.chat, {
  groupLabel: {
    labelText: "Anggota yang ditandai akan muncul di sini"
  }
});
```

## Mengirim Pesan kepada Anggota Grup

``` javascript
await sock.sendMessageMembers(m.chat, {
  extendedTextMessage: {
    text: "Halo seluruh anggota"
  }
}, {});
```

------------------------------------------------------------------------

# Helper sendMessage

## Mengirim Pesan Teks

``` javascript
await sock.sendText(m.chat, "Halo!", {
  contextInfo: {
    mentionedJid: [m.chat]
  }
}, {
  key: {
    remoteJid: "status@broadcast",
    participant: m.sender,
    fromMe: true
  },
  message: {
    conversation: "\0"
  }
});
```

## Mengirim Gambar

``` javascript
await sock.sendImage(
  m.chat,
  { url: "./modal.jpg" },
  "Keterangan gambar",
  {
    contextInfo: {
      mentionedJid: [m.chat]
    }
  },
  {
    key: {
      remoteJid: "status@broadcast",
      participant: m.sender,
      fromMe: true
    },
    message: {
      conversation: "\0"
    }
  }
);
```

## Mengirim Video

``` javascript
await sock.sendVideo(
  m.chat,
  { url: "./video.mp4" },
  "Keterangan video",
  {
    contextInfo: {
      mentionedJid: [m.chat]
    }
  },
  {
    key: {
      remoteJid: "status@broadcast",
      participant: m.sender,
      fromMe: true
    },
    message: {
      conversation: "\0"
    }
  }
);
```

## Mengirim Audio

``` javascript
await sock.sendAudio(
  m.chat,
  { url: "./modal.mp3" },
  {
    contextInfo: {
      mentionedJid: [m.chat]
    }
  },
  {
    key: {
      remoteJid: "status@broadcast",
      participant: m.sender,
      fromMe: true
    },
    message: {
      conversation: "\0"
    }
  }
);
```

## Mengirim Lokasi

``` javascript
await sock.sendLocation(
  m.chat,
  "Keterangan lokasi",
  90.0,
  90.0,
  "https://example.com",
  "1234567890",
  {
    contextInfo: {
      mentionedJid: [m.chat]
    }
  },
  {
    key: {
      remoteJid: "status@broadcast",
      participant: m.sender,
      fromMe: true
    },
    message: {
      conversation: "\0"
    }
  }
);
```

## Mengirim Polling

``` javascript
await sock.sendPoll(
  m.chat,
  "Silakan pilih salah satu",
  ["Pilihan 1", "Pilihan 2", "Pilihan 3"],
  true,
  {
    contextInfo: {
      mentionedJid: [m.chat]
    }
  },
  {
    key: {
      remoteJid: "status@broadcast",
      participant: m.sender,
      fromMe: true
    },
    message: {
      conversation: "\0"
    }
  }
);
```

## Mengirim Kuis

``` javascript
await sock.sendQuiz(
  m.chat,
  "Pertanyaan kuis",
  ["Pilihan 1", "Pilihan 2", "Pilihan 3"],
  "2",
  {
    contextInfo: {
      mentionedJid: [m.chat]
    }
  },
  {
    key: {
      remoteJid: "status@broadcast",
      participant: m.sender,
      fromMe: true
    },
    message: {
      conversation: "\0"
    }
  }
);
```

## Mengirim Mention Status

``` javascript
await sock.statusMention(m.chat, {
  extendedTextMessage: {
    text: "Anda disebut dalam status"
  }
});
```

------------------------------------------------------------------------

# Fitur Gabungan (1.1.0)

WaBail 1.1.0 menggabungkan sejumlah fitur tambahan dari fork `wbails` ke
dalam inti pengembangan Revanhdyh.

Berikut merupakan fitur tambahan yang tersedia:

-   **Lapisan Socket:** Fitur privasi, interoperabilitas, GraphQL/Wamo,
    dan pembuat pesan melalui `lib/Socket/privacy.js`, `interop.js`,
    `graphql.js`, dan `message-builder.js`.
-   **Protokol USync Tambahan:** Dukungan business, picture, text
    status, sidelist, dan feature melalui direktori `lib/WAUSync/`.
-   **Sticker Pack:** Dukungan pengiriman pesan paket stiker menggunakan
    `{ stickerPacks: {...} }` serta helper metadata stiker melalui
    `lib/Utils/sticker.js`. Memerlukan FFmpeg pada PATH untuk konversi
    stiker.
-   **SQLite Authentication:** Dukungan `useSqliteAuthState`, yang
    memerlukan Node.js 22.5+ karena menggunakan `node:sqlite`. Modul
    dimuat secara lazy sehingga Node.js 20 tetap dapat digunakan selama
    fitur tersebut tidak dipanggil.
-   **Persistensi Store:** `makeInMemoryStore` mendukung `writeToFile`,
    `readFromFile`, dan `writeToFileInterval`.
-   **Fallback cstoken:** Menyimpan NCT salt dari sinkronisasi app-state
    dan melampirkan `cstoken` pada pengiriman pesan pribadi yang tidak
    memiliki `tctoken`. Fitur ini dapat dinonaktifkan per pesan
    menggunakan `{ cstoken: false }`.

Implementasi newsletter menggunakan implementasi dari WaBail melalui
`lib/Socket/newsletter.js` tanpa perubahan.

------------------------------------------------------------------------

# Kredit dan Penghargaan

Proyek ini tidak akan berkembang tanpa dukungan, kontribusi, dan bantuan
dari berbagai pihak.

Kami menyampaikan penghargaan dan rasa terima kasih kepada:

### Pengembang Utama

-   **Revanhdyh** --- Pengembang dan pemelihara utama proyek ini.

### Kontributor

-   **PouCode** --- Kontributor yang turut membantu pengembangan proyek.

### Dukungan dan Apresiasi

-   **Orang Tua** --- Terima kasih atas doa, dukungan, dan segala
    pengorbanan yang telah diberikan.
-   **Allah SWT** --- Segala puji dan syukur atas rahmat, kesempatan,
    serta kemudahan yang diberikan.
-   **Friends** --- Terima kasih kepada seluruh teman yang telah
    memberikan dukungan dan semangat.
-   **All Supporters** --- Terima kasih kepada seluruh pihak yang telah
    mendukung perjalanan dan perkembangan Revanhdyh.

**Setiap dukungan memiliki arti dan kontribusi tersendiri bagi
perkembangan proyek ini.**

------------------------------------------------------------------------

# Kontribusi

Kami terbuka terhadap laporan masalah, saran pengembangan, dan
kontribusi yang dapat meningkatkan kualitas proyek.

Sebelum mengirimkan kontribusi, silakan membaca panduan berikut:

-   [CONTRIBUTING.md](CONTRIBUTING.md)

Untuk melaporkan masalah atau kesalahan, silakan menggunakan halaman
Issues pada repositori GitHub.

------------------------------------------------------------------------

# Lisensi

Proyek ini menggunakan lisensi **MIT**.

Silakan membaca berkas [LICENSE](LICENSE) untuk mengetahui ketentuan
penggunaan, distribusi, dan hak cipta yang berlaku.

------------------------------------------------------------------------

# Disclaimer

Proyek ini bukan produk resmi WhatsApp dan tidak memiliki hubungan
afiliasi dengan Meta Platforms, Inc.

Penggunaan pustaka ini untuk mengirim pesan massal atau pesan tanpa
persetujuan penerima dapat melanggar ketentuan layanan WhatsApp dan
berpotensi menyebabkan pembatasan atau pemblokiran akun.

Pengguna bertanggung jawab atas seluruh aktivitas yang dilakukan
menggunakan pustaka ini.

**Gunakan secara bijaksana dan bertanggung jawab.**

------------------------------------------------------------------------

<div align="center">

### DEVELOPED AND MAINTAINED BY REVANHDYH

**© Revanhdyh — All Rights Reserved.**

Terima kasih telah menggunakan dan mendukung proyek ini.

</div>
