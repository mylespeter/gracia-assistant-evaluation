
// app/student/assistant/SessionTypeSelector.jsx
'use client'

import { 
  BookOpen, 
  ClipboardCheck, 
  Lightbulb,
  Zap,
  CheckCircle 
} from 'lucide-react'

export default function SessionTypeSelector({ onSelect, selectedType }) {
  const types = [
    {
      id: 'apprentissage',
      title: 'Apprentissage',
      description: 'Posez des questions et explorez le cours en profondeur',
      icon: BookOpen,
      color: 'green'
    },
    {
      id: 'evaluation',
      title: 'Évaluation',
      description: 'Testez vos connaissances avec des questions-réponses',
      icon: ClipboardCheck,
      color: 'blue'
    },
    {
      id: 'conseil',
      title: 'Conseils',
      description: 'Obtenez des astuces et méthodes d\'étude',
      icon: Lightbulb,
      color: 'purple'
    }
  ]

  const getColorClasses = (color, isSelected) => {
    const colors = {
      green: {
        bg: isSelected ? 'bg-green-50' : 'bg-white',
        border: isSelected ? 'border-green-500' : 'border-gray-100',
        hover: 'hover:border-gray-200',
        icon: isSelected ? 'text-green-600' : 'text-gray-400',
        title: isSelected ? 'text-green-700' : 'text-gray-900',
        description: isSelected ? 'text-green-600' : 'text-gray-500'
      },
      blue: {
        bg: isSelected ? 'bg-blue-50' : 'bg-white',
        border: isSelected ? 'border-blue-500' : 'border-gray-100',
        hover: 'hover:border-gray-200',
        icon: isSelected ? 'text-blue-600' : 'text-gray-400',
        title: isSelected ? 'text-blue-700' : 'text-gray-900',
        description: isSelected ? 'text-blue-600' : 'text-gray-500'
      },
      purple: {
        bg: isSelected ? 'bg-purple-50' : 'bg-white',
        border: isSelected ? 'border-purple-500' : 'border-gray-100',
        hover: 'hover:border-gray-200',
        icon: isSelected ? 'text-purple-600' : 'text-gray-400',
        title: isSelected ? 'text-purple-700' : 'text-gray-900',
        description: isSelected ? 'text-purple-600' : 'text-gray-500'
      }
    }
    return colors[color]
  }

  return (
    <div className="bg-white  border  shadow-sm p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-light text-gray-900">
            Mode d'apprentissage
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Choisissez comment vous souhaitez interagir avec l'AI Tutor
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {types.map((type) => {
          const Icon = type.icon
          const isSelected = selectedType === type.id
          const colors = getColorClasses(type.color, isSelected)

          return (
            <button
              key={type.id}
              onClick={() => onSelect(type.id)}
              className={`group w-full text-left p-5  border transition-all ${
                colors.bg
              } ${
                colors.border
              } ${
                !isSelected && colors.hover
              } ${
                !isSelected && 'hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icône */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${
                  isSelected ? `bg-${type.color}-100` : 'bg-gray-50'
                } flex items-center justify-center transition-colors`}>
                  <Icon className={`w-5 h-5 ${colors.icon}`} />
                </div>

                {/* Contenu */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-base font-ligh ${colors.title}`}>
                      {type.title}
                    </h4>
                    {isSelected && (
                      <CheckCircle className={`w-5 h-5 text-${type.color}-500`} />
                    )}
                  </div>
                  <p className={`text-sm mt-1 font-light ${colors.description}`}>
                    {type.description}
                  </p>
                </div>

                {/* Fleche pour l'état non-sélectionné */}
                {!isSelected && (
                  <Zap className="w-5 h-5 text-gray-300 group-hover:text-gray-400 transition-colors" />
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Message contextuel */}
      {selectedType ? (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 text-center flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            Mode <span className="font-medium text-gray-900">
              {types.find(t => t.id === selectedType)?.title}
            </span> sélectionné
          </p>
          <p className="text-xs text-gray-400 text-center mt-1">
            👆 Choisissez maintenant un cours dans la colonne de gauche
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-center text-gray-400">
          Sélectionnez un mode pour commencer
        </p>
      )}
    </div>
  )
}