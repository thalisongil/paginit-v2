import { create } from 'zustand'

interface Image {
  id: string
  url: string
  thumbnailUrl: string
  width: number
  height: number
}

interface ImagesStore {
  images: Image[]
  selectedImageId: string | null
  addImage: (image: Image) => void
  removeImage: (id: string) => void
  selectImage: (id: string | null) => void
}

export const useImagesStore = create<ImagesStore>((set) => ({
  images: [],
  selectedImageId: null,
  addImage: (image) => set((state) => ({ 
    images: [...state.images, image] 
  })),
  removeImage: (id) => set((state) => ({ 
    images: state.images.filter(img => img.id !== id) 
  })),
  selectImage: (id) => set({ selectedImageId: id }),
}))