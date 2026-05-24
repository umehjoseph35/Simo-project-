import { useState } from 'react'
export default function useCustom (initalValue) {
  const [isOpen, setIsOpen] = useState(initalValue);
  
  const onOpen = () => setIsOpen(true)
  const onClose = () => setIsOpen(false)
  const onToggle = () => setIsOpen((prev) => !prev)
   
  return {
    isOpen,
    onOpen,
    onClose,
    onToggle,
  }
}