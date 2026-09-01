<!DOCTYPE html>
<html lang="ca">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Vídeos YouTube</title>

  <link rel="stylesheet" href="/style.css">
</head>

<body>

  <header>
    <h1>📺 Els meus vídeos</h1>
  </header>

  <main>

    <section class="formulari">

      <h2>Afegir vídeo</h2>

      <input
        id="title"
        type="text"
        placeholder="Títol del vídeo"
      >

      <input
        id="youtubeId"
        type="text"
        placeholder="ID YouTube: dQw4w9WgXcQ"
      >

      <button onclick="addVideo()">
        ➕ Afegir vídeo
      </button>

    </section>

    <section>

      <h2>Vídeos</h2>

      <div id="videos"></div>

    </section>

  </main>

  <script src="/app.js"></script>

</body>
</html>