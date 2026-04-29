<template>
  <header class="top-header">
    <div class="top-header__brand">
      <img
        class="brand-image"
        src="https://static.dee3060.com/uploadfiles/personInfo/2025-6-26/1750939441595_.png"
        alt="品牌标识"
      />
    </div>

    <nav class="top-header__nav" aria-label="主导航">
      <button
        v-for="item in items"
        :key="item.key"
        class="top-header__nav-item"
        :class="{ 'is-active': item.active }"
        type="button"
        @click="$emit('select-nav', item.key)"
      >
        {{ item.label }}
      </button>
    </nav>

    <div class="top-header__hero" aria-hidden="true">
      <div class="hero-line"></div>
      <div class="hero-grid"></div>
      <div class="hero-plant"></div>
    </div>

    <div class="top-header__actions">
      <button class="top-header__platform" type="button" @click="$emit('toggle-platform')">
        {{ platformSwitchLabel }}
      </button>
      <a
        v-if="currentPlatform === 'business'"
        class="remote-proxy-btn"
        :href="remoteProxyHref"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="进入微电网 EMS 控制台"
        title="进入微电网 EMS 控制台"
        data-label="EMS控制台"
      >
        <span class="remote-proxy-btn__icon" aria-hidden="true">
          <svg viewBox="0 0 32 32" focusable="false">
            <defs>
              <linearGradient id="mg-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#6fe7ff" />
                <stop offset="100%" stop-color="#2ee7a0" />
              </linearGradient>
              <linearGradient id="mg-core" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9" />
                <stop offset="100%" stop-color="#dff7ff" stop-opacity="0.95" />
              </linearGradient>
            </defs>
            <!-- Outer ring: microgrid loop -->
            <circle
              cx="16"
              cy="16"
              r="11.2"
              fill="none"
              stroke="url(#mg-ring)"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-dasharray="54 18"
            />
            <!-- Microgrid nodes -->
            <circle cx="8.8" cy="16" r="1.25" fill="#9ee7ff" />
            <circle cx="16" cy="8.8" r="1.25" fill="#2ee7a0" />
            <circle cx="23.2" cy="16" r="1.25" fill="#9ee7ff" />
            <circle cx="16" cy="23.2" r="1.25" fill="#2ee7a0" />
            <!-- Core: EMS console card -->
            <path
              d="M10.6 12.2h10.8a2 2 0 0 1 2 2v6.6a2 2 0 0 1-2 2H10.6a2 2 0 0 1-2-2v-6.6a2 2 0 0 1 2-2Z"
              fill="url(#mg-core)"
              opacity="0.98"
            />
            <path d="M12.3 15.1h5.8" stroke="#2a6aec" stroke-width="1.7" stroke-linecap="round" />
            <path d="M12.3 18.2h3.7" stroke="#2a6aec" stroke-width="1.7" stroke-linecap="round" opacity="0.9" />
            <!-- Lightning bolt to imply EMS control/energy -->
            <path
              d="M19.3 14.2h2.8l-1.8 2.8h2l-3.4 4.8.9-3H18.9l.4-.7 1-1.6Z"
              fill="#0f6bf1"
              opacity="0.95"
            />
            <!-- Remote/proxy arrow -->
            <path
              d="M20.6 10.6h3.4v3.4"
              fill="none"
              stroke="#ffffff"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              opacity="0.92"
            />
            <path
              d="M18.8 12.4 24 7.2"
              fill="none"
              stroke="#ffffff"
              stroke-width="1.8"
              stroke-linecap="round"
              opacity="0.92"
            />
          </svg>
        </span>
      </a>
      <button class="icon-btn" type="button" aria-label="刷新">
        <span class="icon-btn__glyph">↻</span>
      </button>
      <button class="icon-btn" type="button" aria-label="消息">
        <span class="icon-btn__glyph">◔</span>
      </button>
      <div class="profile-chip">
        <div class="profile-chip__avatar"></div>
        <div class="profile-chip__meta">
          <strong>管理员</strong>
          <span>系统级</span>
        </div>
        <span class="profile-chip__caret">▾</span>
      </div>
    </div>
  </header>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  platformSwitchLabel: {
    type: String,
    default: '业务平台'
  },
  currentPlatform: {
    type: String,
    required: true
  },
  remoteProxyHref: {
    type: String,
    default: 'http://127.0.0.1:5173/'
  }
})

defineEmits(['toggle-platform', 'select-nav'])
</script>

<style scoped>
.top-header {
  position: relative;
  display: grid;
  grid-template-columns: 186px minmax(320px, auto) minmax(120px, 1fr) auto;
  align-items: center;
  min-height: 52px;
  background: linear-gradient(90deg, #0f6bf1 0%, #2e63dc 100%);
  color: #fff;
  box-shadow: 0 8px 24px rgba(24, 74, 178, 0.18);
  overflow: hidden;
}

.top-header__brand {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 186px;
  min-width: 186px;
  height: 52px;
  padding: 0 12px;
  background: rgba(255, 255, 255, 0.03);
}

.brand-image {
  display: block;
  max-width: 150px;
  max-height: 34px;
  width: auto;
  height: auto;
  object-fit: contain;
}

.top-header__nav {
  display: flex;
  align-items: stretch;
  min-width: 0;
  height: 52px;
  overflow-x: auto;
  scrollbar-width: none;
}

.top-header__nav::-webkit-scrollbar {
  display: none;
}

.top-header__nav-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  min-width: 84px;
  padding: 0 16px;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.95);
  font-size: 13px;
  white-space: nowrap;
  cursor: pointer;
}

.top-header__nav-item.is-active {
  background: rgba(18, 34, 119, 0.18);
  box-shadow: inset 0 -2px 0 rgba(255, 255, 255, 0.2);
  font-weight: 600;
}

.top-header__hero {
  position: relative;
  min-width: 120px;
  height: 52px;
}

.hero-line,
.hero-grid,
.hero-plant {
  position: absolute;
  inset: 0;
}

.hero-line {
  background:
    radial-gradient(circle at 74% 15%, rgba(255, 255, 255, 0.46) 0 2px, transparent 3px),
    radial-gradient(circle at 83% 26%, rgba(255, 255, 255, 0.34) 0 2px, transparent 3px),
    linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.13) 30%, transparent 90%);
}

.hero-grid {
  background:
    linear-gradient(transparent 72%, rgba(255, 255, 255, 0.12) 72% 74%, transparent 74%),
    linear-gradient(90deg, transparent 40%, rgba(255, 255, 255, 0.12) 40% 41%, transparent 41%),
    linear-gradient(90deg, transparent 58%, rgba(255, 255, 255, 0.1) 58% 59%, transparent 59%);
  opacity: 0.65;
}

.hero-plant {
  left: auto;
  right: 30px;
  top: 10px;
  width: 170px;
  height: 34px;
  border-radius: 20px 20px 0 0;
  border-top: 2px solid rgba(255, 255, 255, 0.28);
  border-left: 2px solid rgba(255, 255, 255, 0.22);
  border-right: 2px solid rgba(255, 255, 255, 0.18);
  opacity: 0.48;
}

.top-header__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px 0 18px;
  justify-self: end;
  min-width: max-content;
  position: relative;
}

.top-header__actions::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  bottom: 11px;
  width: 1px;
  background: rgba(255, 255, 255, 0.14);
}

.top-header__platform {
  margin-right: 8px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  opacity: 0.92;
  cursor: pointer;
}

.top-header__platform:hover {
  opacity: 1;
  text-decoration: underline;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease;
}

.icon-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.42);
}

.icon-btn__glyph {
  font-size: 13px;
  line-height: 1;
  opacity: 0.96;
}

.remote-proxy-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid rgba(111, 231, 255, 0.4);
  border-radius: 12px;
  background:
    radial-gradient(circle at 28% 28%, rgba(111, 231, 255, 0.22), rgba(111, 231, 255, 0) 48%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.08));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    0 10px 22px rgba(8, 33, 106, 0.18);
  text-decoration: none;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease,
    background-color 0.18s ease;
}

.remote-proxy-btn:hover {
  transform: translateY(-1px);
  border-color: rgba(111, 231, 255, 0.7);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 12px 28px rgba(8, 33, 106, 0.24),
    0 0 0 3px rgba(46, 231, 160, 0.12);
}

.remote-proxy-btn::after {
  content: attr(data-label);
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgba(19, 35, 71, 0.92);
  color: #eef4ff;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-4px);
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.remote-proxy-btn:hover::after {
  opacity: 1;
  transform: translateY(0);
}

.remote-proxy-btn__icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
}

.remote-proxy-btn__icon svg {
  width: 100%;
  height: 100%;
}

.profile-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 2px;
}

.profile-chip__avatar {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
  border: 2px solid rgba(255, 255, 255, 0.82);
  box-shadow: 0 0 0 2px rgba(120, 172, 255, 0.24);
}

.profile-chip__avatar::before {
  content: '';
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 32%, #fefefe 0 22%, #f7c6cf 23% 34%, transparent 35%),
    radial-gradient(circle at 50% 77%, #e7f0ff 0 28%, #aec8ff 29% 52%, #5d8bff 53% 100%);
}

.profile-chip__meta {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.profile-chip__meta strong {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.profile-chip__meta span {
  font-size: 11px;
  opacity: 0.72;
}

.profile-chip__caret {
  font-size: 12px;
  opacity: 0.84;
}

@media (max-width: 1320px) {
  .top-header {
    grid-template-columns: 186px minmax(0, 1fr) 84px auto;
  }

  .top-header__hero {
    opacity: 0.45;
  }
}

@media (max-width: 1120px) {
  .top-header {
    grid-template-columns: 186px minmax(320px, 1fr) auto;
  }

  .top-header__hero {
    display: none;
  }
}

@media (max-width: 820px) {
  .top-header {
    grid-template-columns: 160px 1fr;
    row-gap: 4px;
    padding-bottom: 8px;
  }

  .top-header__brand {
    width: 160px;
    min-width: 160px;
  }

  .top-header__actions {
    grid-column: 1 / -1;
    justify-self: stretch;
    justify-content: flex-end;
  }

  .top-header__actions::before {
    display: none;
  }

  .top-header__nav {
    overflow-x: auto;
  }

  .top-header__nav-item {
    min-width: 98px;
    font-size: 14px;
  }
}
</style>
