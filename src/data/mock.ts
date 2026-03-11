export interface TreeNode {
  key: string
  label: string
  isLeaf: boolean
  children?: TreeNode[]
}

export interface DocumentImage {
  id: string
  url: string
}

export interface ExtractionInfo {
  id: number
  lineNumber: number
  quantity: number
  amountWithoutTax: number
  amountWithTax: number
  productName?: string
  unit?: string
}

export interface DocumentData {
  id: string
  name: string
  images: DocumentImage[]
  extractionInfo: ExtractionInfo[]
}

const generateImages = (docId: string, count: number): DocumentImage[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${docId}-img-${i}`,
    url: `https://picsum.photos/seed/${docId}-${i}/800/1000`,
  }))
}

const productNames = [
  '办公桌椅', '电脑设备', '打印耗材', '文具用品', '清洁用品',
  '饮水设备', '空调维修', '网络设备', '投影仪', '扫描仪',
  '复印纸', '文件夹', '计算器', '订书机', '胶带',
]

const units = ['套', '台', '个', '箱', '包', '盒', '支']

const generateExtractionInfo = (count: number): ExtractionInfo[] => {
  return Array.from({ length: count }, (_, i) => {
    const quantity = Math.floor(Math.random() * 100) + 1
    const unitPrice = Math.random() * 1000 + 10
    const amountWithoutTax = quantity * unitPrice
    const amountWithTax = amountWithoutTax * 1.13
    return {
      id: i + 1,
      lineNumber: i + 1,
      quantity,
      amountWithoutTax: Math.round(amountWithoutTax * 100) / 100,
      amountWithTax: Math.round(amountWithTax * 100) / 100,
      productName: productNames[i % productNames.length],
      unit: units[i % units.length],
    }
  })
}

export const documentTreeData: TreeNode[] = [
  {
    key: 'folder-1',
    label: '财务账单',
    isLeaf: false,
    children: [
      {
        key: 'doc-1-1',
        label: '2024年1月账单',
        isLeaf: true,
      },
      {
        key: 'doc-1-2',
        label: '2024年2月账单',
        isLeaf: true,
      },
      {
        key: 'doc-1-3',
        label: '2024年3月账单',
        isLeaf: true,
      },
    ],
  },
  {
    key: 'folder-2',
    label: '采购合同',
    isLeaf: false,
    children: [
      {
        key: 'doc-2-1',
        label: '原材料采购合同',
        isLeaf: true,
      },
      {
        key: 'doc-2-2',
        label: '设备采购合同',
        isLeaf: true,
      },
    ],
  },
  {
    key: 'folder-3',
    label: '销售单据',
    isLeaf: false,
    children: [
      {
        key: 'doc-3-1',
        label: '第一季度销售单',
        isLeaf: true,
      },
      {
        key: 'doc-3-2',
        label: '第二季度销售单',
        isLeaf: true,
      },
      {
        key: 'doc-3-3',
        label: '第三季度销售单',
        isLeaf: true,
      },
      {
        key: 'doc-3-4',
        label: '第四季度销售单',
        isLeaf: true,
      },
    ],
  },
]

export const documentDataMap: Record<string, DocumentData> = {
  'doc-1-1': {
    id: 'doc-1-1',
    name: '2024年1月账单',
    images: generateImages('doc-1-1', 15),
    extractionInfo: generateExtractionInfo(85),
  },
  'doc-1-2': {
    id: 'doc-1-2',
    name: '2024年2月账单',
    images: generateImages('doc-1-2', 8),
    extractionInfo: generateExtractionInfo(92),
  },
  'doc-1-3': {
    id: 'doc-1-3',
    name: '2024年3月账单',
    images: generateImages('doc-1-3', 10),
    extractionInfo: generateExtractionInfo(78),
  },
  'doc-2-1': {
    id: 'doc-2-1',
    name: '原材料采购合同',
    images: generateImages('doc-2-1', 5),
    extractionInfo: generateExtractionInfo(65),
  },
  'doc-2-2': {
    id: 'doc-2-2',
    name: '设备采购合同',
    images: generateImages('doc-2-2', 6),
    extractionInfo: generateExtractionInfo(55),
  },
  'doc-3-1': {
    id: 'doc-3-1',
    name: '第一季度销售单',
    images: generateImages('doc-3-1', 20),
    extractionInfo: generateExtractionInfo(120),
  },
  'doc-3-2': {
    id: 'doc-3-2',
    name: '第二季度销售单',
    images: generateImages('doc-3-2', 18),
    extractionInfo: generateExtractionInfo(108),
  },
  'doc-3-3': {
    id: 'doc-3-3',
    name: '第三季度销售单',
    images: generateImages('doc-3-3', 12),
    extractionInfo: generateExtractionInfo(95),
  },
  'doc-3-4': {
    id: 'doc-3-4',
    name: '第四季度销售单',
    images: generateImages('doc-3-4', 14),
    extractionInfo: generateExtractionInfo(110),
  },
}

export const emptyDocumentData: DocumentData = {
  id: '',
  name: '',
  images: [],
  extractionInfo: [],
}
