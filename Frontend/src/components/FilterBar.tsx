import { useState } from "react"



interface Props {
  onApply: (language?: string, level?: string) => void
}

const FilterBar:React.FC<Props> = ({ onApply }) => {
  const [language, setLanguage] = useState("")
  const [level, setLevel] = useState("")

  return (
    <div className="flex flex-wrap gap-4 bg-gray-900 p-4 rounded-xl">
      <select
        className="bg-gray-800 text-white px-3 py-2 rounded-lg"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="">All languages</option>
        <option value="JavaScript">JavaScript</option>
        <option value="TypeScript">TypeScript</option>
        <option value="Python">Python</option>
        <option value="Java">Java</option>
        <option value="Go">Go</option>
        <option value="C++">C++</option>
      </select>

      <select
        className="bg-gray-800 text-white px-3 py-2 rounded-lg"
        value={level}
        onChange={(e) => setLevel(e.target.value)}
      >
        <option value="">Select Level</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>

      <button
        onClick={() => onApply(language || undefined, level || undefined)}
        className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded font-medium"
      >Apply</button>

    </div>
  )
}

export default FilterBar
