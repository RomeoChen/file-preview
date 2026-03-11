<script setup lang="ts">
import { ref, h } from 'vue'
import { NTree, NEmpty, NIcon } from 'naive-ui'
import { FolderOutline, ImageOutline } from '@vicons/ionicons5'
import { useDocumentStore } from '../stores/document'
import type { TreeOption } from 'naive-ui'
import type { TreeNode } from '../data/mock'

const store = useDocumentStore()
const expandedKeys = ref<string[]>(['folder-1', 'folder-2', 'folder-3'])

const treeOptions = ref<TreeOption[]>(
  store.treeData as unknown as TreeOption[]
)

const handleSelect = (keys: string[]) => {
  if (keys.length > 0) {
    const key = keys[0]
    if (!key) return
    const node = findNode(store.treeData, key)
    if (node && node.isLeaf) {
      store.setSelectedDoc(key)
    }
  }
}

const findNode = (nodes: TreeNode[], key: string): TreeNode | null => {
  for (const node of nodes) {
    if (node.key === key) return node
    if (node.children) {
      const found = findNode(node.children, key)
      if (found) return found
    }
  }
  return null
}

const renderPrefix = ({ option }: { option: TreeOption }) => {
  const node = option as unknown as TreeNode
  if (node.isLeaf) {
    return h(NIcon, { component: ImageOutline, size: 16, class: 'text-primary' })
  }
  return h(NIcon, { component: FolderOutline, size: 16, class: 'text-amber-500' })
}
</script>

<template>
  <div class="h-full bg-white rounded-xl shadow-sm overflow-hidden">
    <div class="h-14 flex items-center px-5 border-b border-gray-100 bg-gray-50">
      <h2 class="text-base font-semibold text-gray-700">文档结构</h2>
    </div>
    <div class="flex-1 overflow-auto p-3">
      <div v-if="!store.treeData || store.treeData.length === 0" class="h-full flex items-center justify-center">
        <n-empty description="暂无文档" />
      </div>
      <n-tree
        v-else
        :data="treeOptions"
        :default-expanded-keys="expandedKeys"
        :render-prefix="renderPrefix"
        selectable
        block-line
        class="document-tree"
        @update:selected-keys="handleSelect"
      />
    </div>
  </div>
</template>

<style scoped>
.document-tree :deep(.n-tree-node) {
  border-radius: 6px;
  margin-bottom: 2px;
}
.document-tree :deep(.n-tree-node--selected) {
  background-color: #eff6ff !important;
}
.document-tree :deep(.n-tree-node:hover) {
  background-color: #f8fafc !important;
}
</style>
