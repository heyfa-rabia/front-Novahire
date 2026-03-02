<template>
  <div class="sidebar-footer" :class="{ collapsed: isCollapsed }">
    <div class="user-avatar-sm" v-if="!isCollapsed" :style="avatarStyle">AB</div>
    <div class="user-details" v-if="!isCollapsed">
      <span class="user-name">Ahmed Ben Ali</span>
      <span class="user-company">TechCorp Tunisia</span>
    </div>
    <button class="logout-btn" @click="$emit('logout')" type="button" title="Déconnexion">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
    </button>
  </div>
</template>

<script>
export default {
  name: 'SidebarFooter',
  emits: ['logout'],
  props: {
    isCollapsed: {
      type: Boolean,
      default: false
    },
    accentColor: {
      type: String,
      default: '#F7C902'
    },
    accentDark: {
      type: String,
      default: '#D4A50E'
    }
  },
  computed: {
    avatarStyle() {
      return {
        background: `linear-gradient(135deg, ${this.accentColor}, ${this.accentDark})`
      }
    }
  }
}
</script>

<style scoped>
.sidebar-footer {
  padding: 14px;
  border-top: 1px solid rgb(205, 196, 196);
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar-sm {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 12px;
  color: #0D1821;
  flex-shrink: 0;
}

.user-details {
  flex: 1;
  overflow: hidden;
}

.user-name {
  display: block;
  color: rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-company {
  display: block;
  color: rgb(72, 69, 69);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.logout-btn {
  background: none;
  border: none;
  color: rgb(244, 5, 5);
  cursor: pointer;
}

.sidebar-footer.collapsed {
  justify-content: center;
}

.logout-btn svg {
  width: 16px;
  height: 16px;
}
</style>
