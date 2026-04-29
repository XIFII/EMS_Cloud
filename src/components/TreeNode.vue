<template>
  <div class="tree-node">
    <div
      class="tree-node__row"
      :class="{ 'is-selected': isSelected }"
      :style="{ '--level': level }"
      @click="emit('select', node.id)"
    >
      <button
        v-if="hasChildren"
        class="tree-node__toggle"
        type="button"
        :aria-label="node.expanded ? '收起' : '展开'"
        @click.stop="emit('toggle', node.id)"
      >
        {{ node.expanded ? '▾' : '▸' }}
      </button>
      <span v-else class="tree-node__spacer"></span>
      <span class="tree-node__label">{{ node.label }}</span>
    </div>

    <div v-if="hasChildren && node.expanded" class="tree-node__children">
      <TreeNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :level="level + 1"
        :selected-id="selectedId"
        @toggle="emit('toggle', $event)"
        @select="emit('select', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  node: {
    type: Object,
    required: true
  },
  level: {
    type: Number,
    default: 0
  },
  selectedId: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['toggle', 'select'])

const hasChildren = computed(() => props.node.children?.length > 0)
const isSelected = computed(() => props.selectedId === props.node.id)
</script>

<style scoped>
.tree-node__row {
  display: flex;
  align-items: center;
  min-height: 24px;
  padding: 0 10px 0 calc(14px + var(--level) * 18px);
  color: #5d6980;
  font-size: 14px;
  cursor: pointer;
}

.tree-node__row:hover {
  background: rgba(42, 106, 236, 0.06);
}

.tree-node__row.is-selected {
  background: #edf3ff;
  color: var(--color-primary);
}

.tree-node__toggle,
.tree-node__spacer {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-right: 4px;
  color: #7c889c;
  font-size: 12px;
  flex: 0 0 18px;
}

.tree-node__toggle {
  border: 0;
  background: transparent;
  cursor: pointer;
}

.tree-node__label {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 24px;
}

.tree-node__children {
  position: relative;
}
</style>
