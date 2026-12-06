<template>
  <article class="app-card">
    <div class="card-top">
      <div class="mark-box">
        <AppMark :name="app.icon" :size="24" />
      </div>
      <span class="category-label">{{ app.category }}</span>
    </div>

    <div class="card-body">
      <div class="title-row">
        <h2 class="app-title">{{ app.name }}</h2>
        <span class="live-pill">Live</span>
      </div>
      <p v-if="app.note" class="app-note">{{ app.note }}</p>
    </div>

    <a
      :href="app.url"
      target="_blank"
      rel="noopener noreferrer"
      class="open-btn"
    >
      Open App
    </a>
  </article>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";
import AppMark from "./AppMark.vue";
import type { PortalApp } from "../data/apps";

export default defineComponent({
  name: "AppCard",
  components: { AppMark },
  props: {
    app: {
      type: Object as PropType<PortalApp>,
      required: true,
    },
  },
});
</script>

<style scoped>
.app-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: 24px;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  transition: border-color 0.18s ease, box-shadow 0.18s ease,
    transform 0.18s ease;
}

.app-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mark-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background-color: var(--bg);
  border: 1px solid var(--border);
  color: var(--ink);
}

.category-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-muted);
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.app-title {
  font-size: 19px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.live-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: var(--radius-full);
  background-color: var(--live-bg);
  color: var(--live-ink);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.3;
}

.app-note {
  font-size: 14px;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.open-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 42px;
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  background-color: var(--accent);
  color: var(--accent-text);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.01em;
  transition: background-color 0.16s ease;
}

.open-btn:hover {
  background-color: var(--accent-hover);
}

@media (max-width: 600px) {
  .open-btn {
    min-height: 44px;
  }
}
</style>
