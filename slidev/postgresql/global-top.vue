
<template>
  <div class="presentation-toolbar">
    <button @click="$nav.prev()">←</button>
    <span>{{ $nav.currentPage }} / {{ $nav.total }}</span>
    <button @click="$nav.next()">→</button>
    <button @click="toggleFullscreen">⛶</button>
  </div>
</template>

<script setup>
function toggleFullscreen() {
  if (!document.fullscreenElement)
    document.documentElement.requestFullscreen()
  else
    document.exitFullscreen()
}
</script>

<style>
.presentation-toolbar {
  position: fixed;
  bottom: 12px;
  right: 16px;
  z-index: 999999;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 7px;
  background: rgba(255,255,255,.94);
  border: 1px solid #dbe3ec;
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0,0,0,.10);
}

.presentation-toolbar button {
  min-width: 27px;
  padding: 4px 7px;
  border: 1px solid #dbe3ec;
  border-radius: 4px;
  background: #f1f5f9;
  color: #334155;
  font-size: 12px;
  cursor: pointer;
}

.presentation-toolbar span {
  color: #475569;
  font-size: 11px;
  font-weight: 600;
  padding: 0 3px;
}
</style>
