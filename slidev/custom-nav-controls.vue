
<template>
  <div class="custom-controls">
    <button class="icon-btn" title="Previous slide" @click="$nav.prev">
      ← Previous
    </button>

    <span class="counter">
      {{ $nav.currentPage }} / {{ $nav.total }}
    </span>

    <button class="icon-btn" title="Next slide" @click="$nav.next">
      Next →
    </button>

    <button class="icon-btn" title="Fullscreen" @click="toggleFullscreen">
      ⛶ Fullscreen
    </button>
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
.custom-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.custom-controls button {
  background: white;
  color: #334155;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 8px 12px;
  cursor: pointer;
}

.custom-controls button:hover {
  background: #eaf3fc;
}

.counter {
  color: white;
  font-weight: 600;
}
</style>
