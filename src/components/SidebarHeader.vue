<template>
  <div class="sidebar-header">
    <div class="logo-stack" v-if="!isCollapsed">
      <img :src="logoUrl" alt="NovaHire" class="sidebar-logo" />
      <span class="brand-role" v-if="showBrandRole" :style="roleStyle">{{ roleLabel }}</span>
    </div>
    <div class="sidebar-brand" v-if="!isCollapsed">
      <!-- reserved for optional brand name/content; configure freely -->
    </div>
    <button
      v-if="collapsible"
      class="collapse-btn"
      @click="$emit('toggle-collapse')"
      type="button"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.png'

export default {
  name: 'SidebarHeader',
  emits: ['toggle-collapse'],
  props: {
    isCollapsed: {
      type: Boolean,
      default: false
    },
    collapsible: {
      type: Boolean,
      default: false
    },
    showBrandName: {
      type: Boolean,
      default: true
    },
    // allow toggling the small role text under the logo independently
    showBrandRole: {
      type: Boolean,
      default: true
    },
    roleLabel: {
      type: String,
      default: 'Espace Recruteur'
    },
    accentColor: {
      type: String,
      default: '#F7C902'
    }
  },
  data() {
    return {
      logoUrl
    }
  },
  computed: {
    roleStyle() {
      const baseColor = this.accentColor
      const baseRgb = baseColor === '#00A7E1' ? '0, 167, 225' : '247, 201, 2'
      return {
        color: '#2b2b2b',
        background: `rgba(${baseRgb}, 0.12)`
      }
    }
  }
}
</script>

<style scoped>
.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 14px;
  border-bottom: 1px solid rgba(205, 196, 196);
}

.sidebar-logo {
  width: 164px;
  height: 50px;
  border-radius: 10px;
  image-rendering: auto;
  /* horizontal offset: --logo-translate-x */
  transform: translateX(var(--logo-translate-x, 13px));
  transition: transform 120ms ease;
}

.logo-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.sidebar-brand {
  flex: 1;
  overflow: hidden;
}

.brand-name {
  display: block;
  color: #F7C902;
  font-weight: 700;
  font-size: 16px;
  white-space: nowrap;
}

.brand-role {
  display: inline-block;
  font-weight: 600;
  font-size: 13px;
  padding: 4px 8px;
  border-radius: 10px;
  white-space: nowrap;
  letter-spacing: 0.2px;
  /* horizontal offset: --brandrole-translate-x */
  transform: translateX(var(--brandrole-translate-x, 50px));
  transition: transform 120ms ease, background 150ms ease, color 150ms ease;
  box-shadow: 0 1px 0 rgba(0,0,0,0.03);
}
.brand-role:hover {
  background: rgba(247, 201, 2, 0.18);
}

.collapse-btn {
  margin-left: auto;
  background: none;
  border: none;
  color: rgba(0, 0, 0, 0.4);
  cursor: pointer;
  flex-shrink: 0;
}

.collapse-btn svg {
  width: 18px;
  height: 18px;
}
</style>
