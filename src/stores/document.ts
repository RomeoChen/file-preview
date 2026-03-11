import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { documentTreeData, documentDataMap, emptyDocumentData, type TreeNode, type DocumentData } from '../data/mock'

export const useDocumentStore = defineStore('document', () => {
  const treeData = ref<TreeNode[]>(documentTreeData)
  const selectedDocId = ref<string>('')
  
  const currentDocument = computed<DocumentData>(() => {
    if (!selectedDocId.value) {
      return emptyDocumentData
    }
    return documentDataMap[selectedDocId.value] || emptyDocumentData
  })
  
  const currentImages = computed(() => currentDocument.value.images)
  const currentExtractionInfo = computed(() => currentDocument.value.extractionInfo)
  
  const setSelectedDoc = (docId: string) => {
    selectedDocId.value = docId
  }
  
  return {
    treeData,
    selectedDocId,
    currentDocument,
    currentImages,
    currentExtractionInfo,
    setSelectedDoc,
  }
})
