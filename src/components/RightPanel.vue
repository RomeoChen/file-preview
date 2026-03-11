<script setup lang="ts">
import { ref, computed } from 'vue'
import { NDataTable, NEmpty, NPagination } from 'naive-ui'
import { useDocumentStore } from '../stores/document'

const store = useDocumentStore()
const currentPage = ref(1)
const pageSize = ref(10)

const columns = [
  { title: '序号', key: 'id', width: 50 },
  { title: '行号', key: 'lineNumber', width: 50 },
  { title: '品名', key: 'productName', width: 100 },
  { title: '单位', key: 'unit', width: 50 },
  { title: '数量', key: 'quantity', width: 60 },
  { 
    title: '金额(不含税)', 
    key: 'amountWithoutTax', 
    width: 120,
    render: (row: any) => formatCurrency(row.amountWithoutTax)
  },
  { 
    title: '金额(含税)', 
    key: 'amountWithTax', 
    width: 120,
    render: (row: any) => formatCurrency(row.amountWithTax)
  },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value)
}

const tableData = computed(() => store.currentExtractionInfo)

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return tableData.value.slice(start, end)
})

const totalCount = computed(() => tableData.value.length)

const handlePageChange = (page: number) => {
  currentPage.value = page
}
</script>

<template>
  <div class="h-full bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
    <div class="h-14 flex items-center px-5 border-b border-gray-100 bg-gray-50">
      <h2 class="text-base font-semibold text-gray-700">提取信息</h2>
      <span class="ml-2 text-xs text-gray-400">(共 {{ totalCount }} 条)</span>
    </div>
    <div class="flex-1 overflow-auto p-4">
      <div v-if="!store.selectedDocId" class="h-full flex items-center justify-center">
        <n-empty description="请选择文档" />
      </div>
      <div v-else-if="tableData.length === 0" class="h-full flex items-center justify-center">
        <n-empty description="暂无提取信息" />
      </div>
      <template v-else>
        <n-data-table
          :columns="columns"
          :data="paginatedData"
          :max-height="500"
          :single-line="false"
          size="small"
          :bordered="false"
          class="info-table"
        />
        <div class="flex justify-end items-center mt-4 pt-3 border-t border-gray-100">
          <n-pagination
            v-model:page="currentPage"
            :page-count="Math.ceil(totalCount / pageSize)"
            :page-sizes="[10, 20, 50]"
            :page-size="pageSize"
            show-size-picker
            @update:page="handlePageChange"
            @update:page-size="(size: number) => { pageSize = size; currentPage = 1; }"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.info-table :deep(.n-data-table-th) {
  background-color: #f8fafc !important;
  font-weight: 600;
}
.info-table :deep(.n-data-table-tr) {
  border-bottom: 1px solid #f1f5f9;
}
.info-table :deep(.n-data-table-tr:hover) {
  background-color: #f8fafc !important;
}
</style>
