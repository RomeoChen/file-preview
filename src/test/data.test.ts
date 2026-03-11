import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useDocumentStore } from '../stores/document'
import { documentTreeData, documentDataMap, emptyDocumentData } from '../data/mock'
import type { TreeNode, ExtractionInfo, DocumentData } from '../data/mock'

describe('Mock Data Tests', () => {
  it('should have document tree data', () => {
    expect(documentTreeData).toBeDefined()
    expect(documentTreeData.length).toBeGreaterThan(0)
  })

  it('should have 3 folders in tree', () => {
    const folders = documentTreeData.filter((node: TreeNode) => !node.isLeaf)
    expect(folders.length).toBe(3)
  })

  it('should have correct folder names', () => {
    const folderNames = documentTreeData.map((node: TreeNode) => node.label)
    expect(folderNames).toContain('财务账单')
    expect(folderNames).toContain('采购合同')
    expect(folderNames).toContain('销售单据')
  })

  it('should have document data for each leaf node', () => {
    const leafNodes: string[] = []
    const collectLeaves = (nodes: TreeNode[]) => {
      nodes.forEach((node: TreeNode) => {
        if (node.isLeaf) {
          leafNodes.push(node.key)
        } else if (node.children) {
          collectLeaves(node.children)
        }
      })
    }
    collectLeaves(documentTreeData)
    
    leafNodes.forEach(key => {
      const doc = documentDataMap[key]
      expect(doc).toBeDefined()
      expect(doc!.images).toBeDefined()
      expect(doc!.extractionInfo).toBeDefined()
    })
  })

  it('should have valid extraction info structure', () => {
    const doc = documentDataMap['doc-1-1'] as DocumentData
    expect(doc).toBeDefined()
    const info = doc.extractionInfo[0] as ExtractionInfo
    
    expect(info).toHaveProperty('id')
    expect(info).toHaveProperty('lineNumber')
    expect(info).toHaveProperty('quantity')
    expect(info).toHaveProperty('amountWithoutTax')
    expect(info).toHaveProperty('amountWithTax')
  })

  it('should have correct empty document data', () => {
    expect(emptyDocumentData.id).toBe('')
    expect(emptyDocumentData.images).toEqual([])
    expect(emptyDocumentData.extractionInfo).toEqual([])
  })
})

describe('Document Store Tests', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should initialize with empty selected doc', () => {
    const store = useDocumentStore()
    expect(store.selectedDocId).toBe('')
  })

  it('should have tree data', () => {
    const store = useDocumentStore()
    expect(store.treeData).toBeDefined()
    expect(store.treeData.length).toBeGreaterThan(0)
  })

  it('should set selected doc', () => {
    const store = useDocumentStore()
    store.setSelectedDoc('doc-1-1')
    expect(store.selectedDocId).toBe('doc-1-1')
  })

  it('should return current document when selected', () => {
    const store = useDocumentStore()
    store.setSelectedDoc('doc-1-1')
    
    expect(store.currentDocument).toBeDefined()
    expect(store.currentDocument.id).toBe('doc-1-1')
  })

  it('should return empty document when nothing selected', () => {
    const store = useDocumentStore()
    
    expect(store.currentDocument.id).toBe('')
    expect(store.currentImages).toEqual([])
    expect(store.currentExtractionInfo).toEqual([])
  })

  it('should return images for selected document', () => {
    const store = useDocumentStore()
    store.setSelectedDoc('doc-1-1')
    
    expect(store.currentImages).toBeDefined()
    expect(store.currentImages.length).toBeGreaterThan(0)
  })

  it('should return extraction info for selected document', () => {
    const store = useDocumentStore()
    store.setSelectedDoc('doc-1-1')
    
    expect(store.currentExtractionInfo).toBeDefined()
    expect(store.currentExtractionInfo.length).toBeGreaterThan(0)
  })
})

describe('Extraction Info Format Tests', () => {
  it('should have positive amounts', () => {
    const doc = documentDataMap['doc-1-1'] as DocumentData
    expect(doc).toBeDefined()
    doc.extractionInfo.forEach((info: ExtractionInfo) => {
      expect(info.amountWithoutTax).toBeGreaterThan(0)
      expect(info.amountWithTax).toBeGreaterThan(0)
    })
  })

  it('should have amount with tax greater than without tax', () => {
    const doc = documentDataMap['doc-1-1'] as DocumentData
    expect(doc).toBeDefined()
    doc.extractionInfo.forEach((info: ExtractionInfo) => {
      expect(info.amountWithTax).toBeGreaterThan(info.amountWithoutTax)
    })
  })

  it('should have integer quantities', () => {
    const doc = documentDataMap['doc-1-1'] as DocumentData
    expect(doc).toBeDefined()
    doc.extractionInfo.forEach((info: ExtractionInfo) => {
      expect(Number.isInteger(info.quantity)).toBe(true)
    })
  })

  it('should have valid line numbers', () => {
    const doc = documentDataMap['doc-1-1'] as DocumentData
    expect(doc).toBeDefined()
    doc.extractionInfo.forEach((info: ExtractionInfo, index: number) => {
      expect(info.lineNumber).toBe(index + 1)
    })
  })
})
