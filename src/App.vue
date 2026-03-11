<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import LeftPanel from './components/LeftPanel.vue'
import CenterPanel from './components/CenterPanel.vue'
import RightPanel from './components/RightPanel.vue'
</script>

<template>
  <div class="h-screen w-screen flex flex-col overflow-hidden bg-gray-100 p-2">
    <Navbar />
    <div class="flex-1 flex overflow-hidden gap-4">
      <div class="w-72 flex-shrink-0 hidden md:block">
        <LeftPanel />
      </div>
      <div class="flex-1 min-w-0">
        <CenterPanel />
      </div>
      <div class="w-[380px] flex-shrink-0 hidden lg:block">
        <RightPanel />
      </div>
    </div>
  </div>
</template>
