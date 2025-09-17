import React, { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { IoClipboardOutline } from "react-icons/io5";
import { BsClipboard2CheckFill } from "react-icons/bs";

const CodeExplanation = ({explanation}) => {

    const [copied, setCopied] = useState(false);

    const handleCopy = async() => {
        try {
            await navigator.clipboard.writeText(explanation);
            setCopied(true);
            setTimeout(() => setCopied(false), 5000);
        } catch (error) {
            console.error("Failed to copy text: ", error)
        }
    }
  return (
    <div className='w-full max-w-4xl mt-6 bg-gray-50 p-6 rounded-2xl shadow-lg '>
        <div className='flex justify-between items-center mb-4'>
            <h2 className='text-xl font-semibold mb-2'>Explanation:</h2>
            <button 
                onClick={handleCopy}
                className='cursor-pointer'
            >
                {copied ? <BsClipboard2CheckFill/> : <IoClipboardOutline/>}
            </button>
        </div>
      
      <Markdown remarkPlugins={[remarkGfm]}>{explanation}</Markdown>
    </div>
  )
}

export default CodeExplanation
