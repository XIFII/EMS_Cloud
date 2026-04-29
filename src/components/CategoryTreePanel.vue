<template>
  <section class="panel tree-panel">
    <header class="panel__header">
      <div class="panel__title-wrap">
        <span class="panel__accent"></span>
        <h2 class="panel__title">品类结构</h2>
      </div>
      <button class="panel__more" type="button" aria-label="更多">☷</button>
    </header>

    <div class="tree-panel__body">
      <TreeNode
        v-for="node in treeState"
        :key="node.id"
        :node="node"
        :selected-id="selectedId"
        @toggle="toggleNode"
        @select="selectNode"
      />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import TreeNode from './TreeNode.vue'

const props = defineProps({
  nodes: {
    type: Array,
    required: true
  }
})

const cloneNodes = (nodes) =>
  nodes.map((node) => ({
    ...node,
    expanded: node.expanded ?? false,
    children: node.children ? cloneNodes(node.children) : undefined
  }))

const treeState = ref(cloneNodes(props.nodes))
const selectedId = ref('pole')

const walkTree = (nodes, handler) => {
  for (const node of nodes) {
    if (handler(node)) {
      return true
    }

    if (node.children?.length && walkTree(node.children, handler)) {
      return true
    }
  }

  return false
}

const toggleNode = (id) => {
  walkTree(treeState.value, (node) => {
    if (node.id === id && node.children?.length) {
      node.expanded = !node.expanded
      return true
    }

    return false
  })
}

const selectNode = (id) => {
  selectedId.value = id
}
</script>

<style scoped>
.panel {
  background: #fff;
  border: 1px solid rgba(231, 236, 246, 0.9);
  border-radius: 10px;
  box-shadow: var(--shadow-card);
}

.panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 12px 10px;
  border-bottom: 1px solid #f2f5fb;
}

.panel__title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.panel__accent {
  width: 4px;
  height: 16px;
  border-radius: 999px;
  background: var(--color-primary);
}

.panel__title {
  margin: 0;
  color: var(--color-text-primary);
  font-size: 16px;
  font-weight: 600;
}

.panel__more {
  border: 0;
  background: transparent;
  color: #9ca8bd;
  cursor: pointer;
}

.tree-panel {
  min-height: calc(100vh - 118px);
  display: flex;
  flex-direction: column;
}

.tree-panel__body {
  flex: 1;
  overflow: auto;
  padding: 6px 0 12px;
}
</style>
