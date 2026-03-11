<script setup lang="ts">
import { NIcon } from 'naive-ui'
import { DocumentTextOutline } from '@vicons/ionicons5'
</script>

<template>
  <nav class="h-14 bg-white flex items-center px-6 shadow-sm rounded-b-lg">
    <div class="flex items-center gap-3">
      <n-icon size="26" class="text-primary">
        <DocumentTextOutline />
      </n-icon>
      <span class="text-lg font-semibold text-gray-800">文档预览系统</span>
    </div>
  </nav>
</template>
