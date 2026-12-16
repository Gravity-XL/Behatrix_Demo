# 🧠 Behatrix Demo

Questa è **Behatrix Demo**, una landing page che abbiamo costruito con **React** e **TypeScript**.
Qui sotto trovi com'è fatta la pagina, come abbiamo organizzato il codice, da dove è nata l'idea e come avviarla.

---

## 💡 L'idea

La nostra idea era quella di **emulare il vero sito di [Bhave](https://bhave.it)**.

Siamo partiti dal sito originale e ci abbiamo aggiunto qualche **tocco grafico pensato da noi**:

- 🧊 il **cubo 3D che ruota** e si inclina, fatto solo con HTML e CSS, senza librerie esterne;
- 💭 le **parole che compaiono e svaniscono** intorno al cubo;
- 📊 il **grafico a barre** che "cresce" quando si apre la pagina;
- 💎 i **rombi** di Stimolo, Significato e Contesto, con una piccola figura geometrica al centro;
- 🌌 **luci sfumate** viola e blu ed effetti *glow* qua e là.

---

## 🗺️ Com'è fatta la pagina

Scorrendo dall'alto verso il basso trovi:

1. 🧭 **Header**: il logo **B behatrix** a sinistra e la scritta *Technology for business* a destra.
2. ✨ **Prima sezione (hero)**: il titolo *"Innovazione che genera valore."*, una breve descrizione e un box informativo. A destra c'è il **cubo 3D** che ruota, con delle parole che compaiono e svaniscono intorno.
3. 📊 **Sezione "Approccio"**: la domanda *"Cambiando l'ordine degli addendi, il risultato cambia?"*, un grafico a barre animato e i tre concetti **Stimolo · Significato · Contesto**.
4. 👣 **Footer**: la riga finale con copyright e slogan.

---

## 🧩 Abbiamo lavorato a componenti

Per renderla più ordinata l'abbiamo **divisa in componenti**: ogni pezzo della pagina ha il suo file `.tsx` (la struttura) e il suo file `.css` (lo stile).

| | Componente       | Cosa fa |
|---|---|---|
| 🧭 | **Header** | la barra in alto con logo e stato |
| 🏠 | **Home** | la pagina vera e propria: mette insieme la prima sezione, il cubo e la sezione Approccio |
| 🧊 | **Cube** | il cubo 3D che ruota e si inclina |
| 👣 | **Footer** | la riga in fondo alla pagina |
| 💭 | **FloatingWords** | le parole che appaiono intorno al cubo |
| 📊 | **ApproachSection** | la seconda sezione con il grafico e i tre concetti |

In `App.tsx` i componenti si usano come se fossero tag HTML:

```tsx
<main className="hero">
  <Header />
  <Home />
  <Footer />
</main>
```

---

## 📁 Struttura delle cartelle

```
Behatrix_Demo/
├── public/                      # file statici (favicon e icone)
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                  # immagini
│   ├── components/              # i "pezzi" della pagina
│   │   ├── ApproachSection/     # 📊 seconda sezione
│   │   │   ├── ApproachSection.tsx
│   │   │   └── ApproachSection.css
│   │   ├── cube/                # 🧊 cubo 3D
│   │   │   ├── Cube.tsx
│   │   │   └── Cube.css
│   │   ├── floating-words/      # 💭 parole intorno al cubo
│   │   │   ├── FloatingWords.tsx
│   │   │   └── FloatingWords.css
│   │   ├── footer/              # 👣 footer
│   │   │   ├── Footer.tsx
│   │   │   └── Footer.css
│   │   └── header/              # 🧭 header
│   │       ├── Header.tsx
│   │       └── Header.css
│   ├── pages/
│   │   └── home/                # 🏠 pagina Home
│   │       ├── Home.tsx
│   │       └── Home.css
│   ├── App.tsx                  # unisce Header, Home e Footer
│   ├── App.css                  # sfondo e layout generale della pagina
│   ├── index.css                # reset di base (margini, font, box-sizing)
│   └── main.tsx                 # punto di partenza: carica App dentro index.html
├── index.html                  
├── package.json                
├── vite.config.ts             
├── eslint.config.js           
└── tsconfig*.json             
```

---

## 🛠️ Tecnologie che abbiamo usato

| | Tecnologia | A cosa ci serve |
|---|---|---|
| ⚛️ | **React 19** | per costruire la pagina a componenti |
| 🟦 | **TypeScript** | è JavaScript con i "tipi": ci avvisa degli errori mentre scriviamo |
| ⚡ | **Vite** | avvia il sito sul computer in pochi secondi e lo aggiorna appena salviamo |
| 🎨 | **CSS** | tutto lo stile, le animazioni e il cubo 3D (`transform`, `perspective`, `@keyframes`) |
| 🧹 | **ESLint** | controlla che il codice sia scritto in modo ordinato |
| 📦 | **Node.js e npm** | per installare le dipendenze e lanciare i comandi |
| 🌱 | **Git e GitHub** | per lavorare in due sullo stesso progetto |

---

## 🚀 Come vedere la pagina

### 1️⃣ Scarica il progetto

```bash
git clone https://github.com/Gravity-XL/Behatrix_Demo.git
```

### 2️⃣ Entra nella cartella

```bash
cd Behatrix_Demo
```

### 3️⃣ Installa le dipendenze


```bash
npm install
```

### 4️⃣ Avvia il sito

```bash
npm run dev
```

### 5️⃣ Aprilo nel browser 🎉

Vai su 👉 **http://localhost:5173**

---


