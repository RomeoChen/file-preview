<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { NEmpty, NSpin } from 'naive-ui'
import { useDocumentStore } from '../stores/document'

const store = useDocumentStore()
const visibleImages = ref<string[]>([])
const loadingImages = ref<Set<string>>(new Set())
const containerRef = ref<HTMLElement | null>(null)
const pageSize = 10

const loadMoreImages = () => {
  const currentLength = visibleImages.value.length
  const images = store.currentImages
  if (currentLength >= images.length) return

  const nextBatch = images.slice(currentLength, currentLength + pageSize)
  visibleImages.value = [...visibleImages.value, ...nextBatch.map(img => img.id)]
}

const observeImage = (imgId: string) => {
  const imgElement = document.getElementById(`img-${imgId}`)
  if (!imgElement) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadingImages.value.add(imgId)
          const img = entry.target as HTMLImageElement
          img.src = store.currentImages.find(i => i.id === imgId)?.url || ''
          img.onload = () => {
            loadingImages.value.delete(imgId)
          }
          observer.unobserve(imgElement)
        }
      })
    },
    { rootMargin: '100px' }
  )
  observer.observe(imgElement)
}

watch(() => store.currentImages, () => {
  if (store.currentImages.length > 0) {
    visibleImages.value = []
    loadMoreImages()
    nextTick(() => {
      visibleImages.value.forEach(imgId => observeImage(imgId))
    })
  }
}, { immediate: true })

watch(() => store.selectedDocId, () => {
  visibleImages.value = []
  loadingImages.value.clear()
  nextTick(() => {
    loadMoreImages()
    setTimeout(() => {
      visibleImages.value.forEach(imgId => observeImage(imgId))
    }, 100)
  })
})

const handleScroll = () => {
  if (!containerRef.value) return
  const { scrollTop, scrollHeight, clientHeight } = containerRef.value
  if (scrollTop + clientHeight >= scrollHeight - 100) {
    loadMoreImages()
  }
}

onMounted(() => {
  if (containerRef.value) {
    containerRef.value.addEventListener('scroll', handleScroll)
  }
})

onUnmounted(() => {
  if (containerRef.value) {
    containerRef.value.removeEventListener('scroll', handleScroll)
  }
})

const getImageUrl = (imgId: string) => {
  return store.currentImages.find(i => i.id === imgId)?.url || ''
}
</script>

<template>
  <div class="h-full bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
    <div class="h-14 flex items-center px-5 border-b border-gray-100 bg-gray-50">
      <h2 class="text-base font-semibold text-gray-700">文档预览</h2>
    </div>
    <div ref="containerRef" class="flex-1 overflow-auto p-4">
      <div v-if="!store.selectedDocId" class="h-full flex items-center justify-center">
        <n-empty description="请选择左侧文档" />
      </div>
      <div v-else-if="store.currentImages.length === 0" class="h-full flex items-center justify-center">
        <n-empty description="暂无预览图片" />
      </div>
      <div v-else class="flex flex-col gap-4">
        <div
          v-for="imgId in visibleImages"
          :key="imgId"
          class="bg-gray-50 rounded-lg overflow-hidden"
        >
          <div class="relative w-full bg-gray-100 min-h-[200px] flex items-center justify-center rounded-lg">
            <n-spin v-if="loadingImages.has(imgId)" size="large" />
            <img
              v-else
              :id="`img-${imgId}`"
              :src="getImageUrl(imgId)"
              :alt="`文档图片 ${imgId}`"
              class="w-full h-auto rounded-lg"
              loading="lazy"
            />
          </div>
        </div>
        <div v-if="visibleImages.length < store.currentImages.length" class="text-center py-4">
          <n-spin size="small" />
          <p class="text-sm text-gray-500 mt-2">加载中...</p>
        </div>
      </div>
    </div>
  </div>
</template>
