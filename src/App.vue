<template>
  <!-- Composant racine de l'application -->
  <div id="app">
    <!-- RouterView affiche le composant correspondant à la route actuelle -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
/* Styles globaux de l'application */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  width: 100%;
  min-height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  --app-scale: 1.08;
  zoom: var(--app-scale);
}

@supports not (zoom: 1) {
  body {
    transform: scale(var(--app-scale));
    transform-origin: top left;
    width: calc(100% / var(--app-scale));
  }
}

#app {
  min-height: 100vh;
  width: 100%;
}

#app > * {
  width: 100%;
}
</style>
